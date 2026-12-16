export interface StreetBox {
  id: number;
  boxNo: string;
  locationEN: string;
  locationTC: string;
  locationSC: string;
  districtEN: string;
  districtTC: string;
  districtSC: string;
  regionEN: string;
  regionTC: string;
  regionSC: string;
  latitude: string;
  longitude: string;
  weekdayCollectionTime: string;
  saturdayCollectionTime: string;
}

export interface SearchCriteria {
  regionEN: string;
  districtEN: string;
  weekdayBefore: string;
  keyword: string;
}

export const EMPTY_CRITERIA: SearchCriteria = {
  regionEN: '',
  districtEN: '',
  weekdayBefore: '',
  keyword: '',
};