import { Injectable, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { SearchCriteria, StreetBox } from './street-box.model';


/**
 * Thin wrapper around the Express REST API.
 * All URLs go through /api, which proxy.conf.json forwards to http://localhost:8888.
 * Change `base` to the deployed server URL when the project is hosted.
 */
@Injectable({ providedIn: 'root' })
export class BoxService {
  private http = inject(HttpClient);
  private base = '/api';


  /** GET /  |  /regionEN/:regionEN  |  /sf/:regionEN/:weekdayCollectionTime */
  search(c: SearchCriteria): Observable<StreetBox[]> {
    let url = this.base + '/';
    if (c.regionEN && c.weekdayBefore) {
      url = this.base + '/sf/' + encodeURIComponent(c.regionEN) + '/' + c.weekdayBefore;
    } else if (c.regionEN) {
      url = this.base + '/regionEN/' + encodeURIComponent(c.regionEN);
    }
    return this.http.get<unknown>(url).pipe(map((res) => this.toList(res)));
  }

  /** GET /boxNo/:boxNo */
  findByBoxNo(boxNo: string): Observable<StreetBox[]> {
    return this.http
      .get<unknown>(this.base + '/boxNo/' + encodeURIComponent(boxNo))
      .pipe(map((res) => this.toList(res)));
  }

  /** POST / */
  create(payload: Partial<StreetBox>): Observable<unknown> {
    return this.http.post<unknown>(this.base + '/', payload).pipe(map((res) => this.assertOk(res)));
  }

  /**
   * PUT /  - the server updates every column and matches the row on boxNo,
   * so the whole record has to be sent, not just the changed fields.
   */
  update(payload: Partial<StreetBox>): Observable<unknown> {
    return this.http.put<unknown>(this.base + '/', payload).pipe(map((res) => this.assertOk(res)));
  }

  /** DELETE /:longitude - the server deletes by longitude */
  remove(longitude: string | number): Observable<unknown> {
    return this.http
      .delete<unknown>(this.base + '/' + encodeURIComponent(String(longitude)))
      .pipe(map((res) => this.assertOk(res)));
  }

  /* ---------------- helpers ---------------- */

  private assertOk(res: unknown): unknown {
    const body = res as Record<string, unknown> | null;
    const code = body ? (body['err_code'] ?? body['errcode']) : undefined;
    if (code === undefined || code === null) {
      return res;
    }
    if (String(code) !== '0000' && String(code) !== '0') {
      const msg = body ? (body['errmsg'] ?? body['message']) : undefined;
      throw new Error(String(msg ?? 'Request rejected (err_code ' + String(code) + ')'));
    }
    return res;
  }

  private toList(res: unknown): StreetBox[] {
    this.assertOk(res);
    if (Array.isArray(res)) {
      return res as StreetBox[];
    }
    const body = res as Record<string, unknown> | null;
    const candidates = body ? [body['data'], body['records'], body['result'], body['boxRecords']] : [];
    for (const c of candidates) {
      if (Array.isArray(c)) {
        return c as StreetBox[];
      }
    }
    return [];
  }
}