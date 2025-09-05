export const mainDataList = [
  {
    label: "رقم الرخصه الصادر من الأمانه",
    name: "license_number_secretariat",
  },
  { label: "رقم الرخصة", name: "license_number" },
  {
    label: "رقم شهادة إشغال",
    name: "occupancy_certificate_number",
  },
  {
    label: "تاريخ بداية الرخصة",
    name: "license_start_date",
  },
  {
    label: "تاريخ نهاية الرخصة",
    name: "license_end_date",
  },
  { label: "نوع الرخصة", name: "license_type" },
  { label: "نوع المبنى", name: "building_type" },
  { label: "عدد المباني", name: "buildings_count" },
  {
    label: "هل الرخصة مفروزة من رخصة أخرى ؟",
    name: "is_license_separated_from_another",
  },
  { label: "الاستخدام الرئيسي", name: "building_main_use" },
  { label: "الاستخدام الفرعي", name: "building_sub_use" },
  {
    label: "مساحة الارض الإجمالية",
    name: "total_land_area",
  },
  { label: "وصف المبنى", name: "building_description" },
];

export const applicantList = [
  { label: "صفة مقدم الطلب", name: "applicant_type" },
  {
    label: "رقم هوية مقدم الطلب",
    name: "applicant_identity",
  },
  { label: "إسم مقدم الطلب", name: "applicant_name" },
  { label: "الجوال", name: "applicant_phone" },
  { label: "البريد الالكتروني", name: "applicant_email", type: "email" },
];

export const ownerList = [
  { label: "اسم المالك", name: "owner_name" },
  { label: "رقم الهوية", name: "owner_identity" },
];

export const ownershipDocumentData = [
  { label: "نوع وثيقة الملكية", name: "ownership_doc_type" },
  {
    label: "رقم وثيقة الملكية",
    name: "ownership_doc_number",
  },
  { label: "تاريخ وثيقة الملكية", name: "ownership_doc_date" },
];

export const constructionComponentsData = [
  {
    label: "مكون البناء",
    name: "building_component",
  },
  {
    label: "مساحة الدور",
    name: "floor_area",
  },
  {
    label: "عدد الادوار",
    name: "floor_count",
  },
  {
    label: "عدد الوحدات",
    name: "units_count",
  },
  {
    label: "استخدام المكون",
    name: "component_usage",
  },
  {
    label: "نسبة البناء",
    name: "export construction_ratio",
  },
];

export const cadastralDecisionData = [
  {
    label: "رقم القرار المساحي",
    name: "cadastral_decision_number",
  },
  {
    label: "تاريخ القرار المساحي",
    name: "cadastral_decision_date",
  },
];

export const dimensionsData = [
  {
    label: "الحد حسب الصك",
    name: "dimensions_limit_according_to_instrument",
  },
  {
    label: "الحد حسب الطبيعة",
    name: "dimensions_limit_according_to_nature",
  },
  {
    label: "الطول حسب الصك",
    name: "dimensions_length_according_to_instrument",
  },
  {
    label: "الطول حسب الطبيعة",
    name: "dimensions_length_according_to_nature",
  },
  { label: "الإرتداد", name: "dimensions_bouncing_back" },
  { label: "البروز", name: "dimensions_prominence" },
];

export const directionList = [
  { label: "الشمال", name: "north" },
  { label: "الشرق", name: "east" },
  { label: "الجنوب", name: "south" },
  { label: "الغرب", name: "west" },
];

export const landData = [
  { label: "رقم القطعة", name: "land_piece_number" },
  { label: "مساحة الارض", name: "land_area" },
  {
    label: "مساحة الارض حسب المخطط",
    name: "land_area_according_to_plan",
  },
  { label: "استخدام قطعة الارض", name: "land_area_use" },
];

export const geographicalSiteData = [
  { label: "الامانة", name: "geo_site_secretariat" },
  { label: "البلدية", name: "geo_site_municipal" },
  { label: "الحي", name: "geo_site_district" },
  { label: "رقم المخطط", name: "geo_site_planned_number" },
  { label: "رقم البلوك", name: "geo_site_block_number" },
];

export const centerPointCoordinate = [
  {
    label: "الإحداثي الشرقي",
    name: "center_point_coordinates_eastern",
  },
  {
    label: "الإحداثي الشمالي",
    name: "center_point_coordinates_northern",
  },
];

export const coordinatesData = [
  { label: "رقم الإحداثي", name: "coordinate_number" },
  { label: "الإحداثي الشرقي", name: "coordinate_eastern" },
  {
    label: "الإحداثي الشمالي",
    name: "coordinate_northern",
  },
];

export const contractData = [
  {
    label: "المكتب الهندسي المشرف",
    name: "contract_supervisor_office",
  },
  {
    label: "المكتب الهندسي المصمم",
    name: "contract_designed_office",
  },
];

export const thermalInsulationData = [
  { label: "نوع الزجاج", name: "thermal_iso_glass_type" },
  {
    label: "قيمة نوع الزجاج",
    name: "thermal_iso_glass_value",
  },
  { label: "نوع السقف", name: "thermal_iso_ceiling_type" },
  {
    label: "قيمة نوع السقف",
    name: "thermal_iso_ceiling_value",
  },
  { label: "نوع الجدران", name: "thermal_iso_wall_type" },
  {
    label: "قيمة نوع الجدران",
    name: "thermal_iso_wall_value",
  },
];
