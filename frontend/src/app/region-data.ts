export interface DistrictOption {
  en: string;
  tc: string;
  sc: string;
}

export interface RegionOption {
  en: string;
  tc: string;
  sc: string;
}

/** 18 districts as they appear in the data.gov.hk street-box dataset */
export const DISTRICTS: DistrictOption[] = [
  { en: 'Central and Western', tc: '中西區', sc: '中西区' },
  { en: 'Wan Chai', tc: '灣仔區', sc: '湾仔区' },
  { en: 'Eastern', tc: '東區', sc: '东区' },
  { en: 'Southern', tc: '南區', sc: '南区' },
  { en: 'Yau Tsim Mong', tc: '油尖旺區', sc: '油尖旺区' },
  { en: 'Sham Shui Po', tc: '深水埗區', sc: '深水埗区' },
  { en: 'Kowloon City', tc: '九龍城區', sc: '九龙城区' },
  { en: 'Wong Tai Sin', tc: '黃大仙區', sc: '黄大仙区' },
  { en: 'Kwun Tong', tc: '觀塘區', sc: '观塘区' },
  { en: 'Kwai Tsing', tc: '葵青區', sc: '葵青区' },
  { en: 'Tsuen Wan', tc: '荃灣區', sc: '荃湾区' },
  { en: 'Tuen Mun', tc: '屯門區', sc: '屯门区' },
  { en: 'Yuen Long', tc: '元朗區', sc: '元朗区' },
  { en: 'North', tc: '北區', sc: '北区' },
  { en: 'Tai Po', tc: '大埔區', sc: '大埔区' },
  { en: 'Sha Tin', tc: '沙田區', sc: '沙田区' },
  { en: 'Sai Kung', tc: '西貢區', sc: '西贡区' },
  { en: 'Islands', tc: '離島區', sc: '离岛区' },
];

export const REGIONS: RegionOption[] = [
  { en: 'HONG KONG', tc: '港島區', sc: '港岛区' },
  { en: 'KOWLOON', tc: '九龍區', sc: '九龙区' },
  { en: 'NEW TERRITORIES', tc: '新界區', sc: '新界区' },
];

export function findDistrict(en: string): DistrictOption {
  return DISTRICTS.find((d) => d.en === en) ?? { en: en, tc: '', sc: '' };
}

export function findRegion(en: string): RegionOption {
  return REGIONS.find((r) => r.en === en) ?? { en: en, tc: '', sc: '' };
}