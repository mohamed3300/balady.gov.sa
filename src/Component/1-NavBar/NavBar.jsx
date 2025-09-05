import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./NavBar.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../../Context/GlobalContext";

function NavBar() {
  const { isAdminUser } = useContext(GlobalContext);

  const lists = [
    {
      title: " عن بلدي",
      id: "1",
      url: "",
      title1: " من نحن ",
      title2: " المشاركة الإلكترونية ",
      url2: " https://balady.gov.sa/ar/e_participation",
      title3: " الأخبار والفعاليات",
      title4: " من نحن",
      url4: " https://balady.gov.sa/ar/about-balady",
      title5: " الاستشارات  ",
      url5: " https://balady.gov.sa/ar/e_participation/11215",
      title6: "الأخبار ",
      url6: " https://balady.gov.sa/ar/news",
      title7: " الهيكل التنظيمي ",
      url7: "https://balady.gov.sa/ar/node/11036",
      title8: " البيانات المفتوحة",
      url8: " https://balady.gov.sa/ar/e_participation/11190",
      title9: "  الفعاليات",
      url9: " https://balady.gov.sa/ar/events-list",
      title10: "  الهيكل الإستراتيجي للوزارة ",
      url10: "https://balady.gov.sa/ar/node/11038",
      title11: " التغذية الراجعة ",
      url11: " https://balady.gov.sa/ar/e_participation/feedback",
      title12: " السياسات والاستراتيجيات ",
      url12: " https://balady.gov.sa/ar/node/11014",
      title13: " التطوير المشترك والأفكار ",
      url13: " https://balady.gov.sa/ar/e_participation/development-and-ideas",
      title14: " أهداف التنمية المستدامة ",
      url14: "https://balady.gov.sa/ar/node/11004",
      title15: " وسائل التواصل الاجتماعي ",
      url15: " https://balady.gov.sa/ar/e_participation/11022",
      title16: " الشركاء",
      url16: " https://balady.gov.sa/ar/partners",
      title17: " الوظائف ",
      url17: " https://balady.gov.sa/ar/node/10982",
      title18: " تواصل معنا ",
      url18: " https://balady.gov.sa/ar/node/11217",
      title19: " المنافسات والميزانية",
      title20: " المنافسات والمشتريات ",
      url20: " https://balady.gov.sa/ar/node/10981",
      title21: " الميزانية والإنفاق",
      url21: "https://balady.gov.sa/ar/node/11050",
    },

    {
      title: " مركز المعرفة",
      id: "2",
      url: "",
      title1: " مبادرات وشراكات ",
      title2: " بيانات وإحصائيات",
      title4: " المبادرات",
      url4: "https://balady.gov.sa/ar/initiatives",
      title5: " البيانات المفتوحة ",
      url5: " https://balady.gov.sa/ar/e_participation/11190",
      title7: " الشراكات ",
      url7: " https://balady.gov.sa/ar/partners",
      title8: " الوثائق والتقارير ",
      url8: "https://balady.gov.sa/ar/prints",
      title10: " منصة استطلاع ",
      url10:
        " https://istitlaa.ncc.gov.sa/ar/Municipality/momra/Pages/default.aspx",
      title11: " إحصائيات ومؤشرات المنصة ",
      url11: " https://balady.gov.sa/ar/e_participation/feedback/11180",
      title12: " منصة تفاعل",
      url12:
        " https://eparticipation.my.gov.sa/e-consultations/consultations/?title=&status=&type=&beneficiary=&sector=",
    },

    {
      title: " الخدمات ",
      id: "3",
      url: "",
      title1: " الصفحات الشخصية ",
      title2: " المنظمات والأنظمة ",
      title3: " التفويض البلدي الإلكتروني ",
      title4: " إدارة الطلبات ",
      url4: " https://balady.gov.sa/ar/services/%D8%B7%D9%84%D8%A8%D8%A7%D8%AA%D9%8A-7",
      title5: " منصة رسم إشغال مرافق الإيواء",
      url5: "https://balady.gov.sa/ar/services/%D9%85%D9%86%D8%B5%D8%A9-%D8%B1%D8%B3%D9%85-%D8%A5%D8%B4%D8%BA%D8%A7%D9%84-%D9%85%D8%B1%D8%A7%D9%81%D9%82-%D8%A7%D9%84%D8%A5%D9%8A%D9%88%D8%A7%D8%A1",
      title6: " إضافة منشأة إلى مدير حساب",
      url6: "https://balady.gov.sa/ar/services/%D8%A5%D8%B6%D8%A7%D9%81%D8%A9-%D9%85%D9%86%D8%B4%D8%A3%D8%A9-%D8%A5%D9%84%D9%89-%D9%85%D8%AF%D9%8A%D8%B1-%D8%AD%D8%B3%D8%A7%D8%A8",
      title7: " إدارة الرخص",
      url7: "https://balady.gov.sa/ar/services/%D8%B1%D8%AE%D8%B5%D9%8A",
      title8: " منصة رسم تقديم منتجات التبغ",
      url8: "https://balady.gov.sa/ar/services/%D9%85%D9%86%D8%B5%D8%A9-%D8%B1%D8%B3%D9%85-%D8%AA%D9%82%D8%AF%D9%8A%D9%85-%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D8%A8%D8%BA",
      title9: " الاستعلام عن طلبات منشأة",
      url9: "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%B7%D9%84%D8%A8%D8%A7%D8%AA-%D9%85%D9%86%D8%B4%D8%A3%D8%A9",
      title10: " لوحة التحكم ",
      url10:
        "https://ssoapp.balady.gov.sa/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3DFE.Balady.Dashboard%26redirect_uri%3Dhttps%253A%252F%252Fapps.balady.gov.sa%252Fdashboardclient%252Fsignin-oidc%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520Dashboard.Client.API.Scope%2520Balady.Log.Scope%2520offline_access%26code_challenge%3DsqpB3qzyVFZQXAPnT3e9glssg1A9lVnTFXtoQEztXwU%26code_challenge_method%3DS256%26nonce%3D638433842542418262.NDQwYzkzZGMtYWNmOS00NWE0LWExNGYtZmQzOGUwYzM0ODBkNDlhMjVlNDEtNTA1ZS00NGZmLTg5OTctN2YxNTQzMjAzNGY5%26state%3DCfDJ8B_YySH18jhFh8-Ra0guytrFkOF6LYni7ajyqaEtPQc-1xqRyPLXBBMlnIlDZ3ektc2WYr1rnIACYBJHG0efFEQlmyIDUcvEujX2B9-WLB_V0UQsvARf15sBs0VTeocgA5XcbemkZu5urxrc9BKUnBqZKKdX9H2NJOpPI6zdz0RnYzD2MT9Yg_2htSScO_L6roKa3-H-PHq-v68u-Ro2szQ4YIis_PiNumm-lPXl6276lKb1y9bU2mjcg-D4iJDI-u9YehMvZcIMRSPvyhIrkbYjusKbSE9380E42y_bc55GzOCIv_L-PQ-9MzhTvKpZBnpER23LvrsxHfCQt2R4PsAbVX_8KrDbMdkh9Xrx1OnN7oUlukmDh4uxYwAMK5cqAGI61zjzoCtsW0vPGFiyTh8dzZ3PdsxRqdFLgwYQ6TWb",
      title11: " بلدي أعمال ",
      url11:
        "https://balady.gov.sa/ar/products/%D8%A8%D9%84%D8%AF%D9%8A-%D8%A3%D8%B9%D9%85%D8%A7%D9%84",
      title011: " الاستعلام عن مفوضي منشأة",
      url011:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%85%D9%81%D9%88%D8%B6%D9%8A-%D9%85%D9%86%D8%B4%D8%A3%D8%A9",
      title13: " تصنيف مقدمي خدمات المدن",
      url13:
        "https://balady.gov.sa/ar/products/%D8%AA%D8%B5%D9%86%D9%8A%D9%81-%D9%85%D9%82%D8%AF%D9%85%D9%8A-%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AF%D9%86",

      title001: " الرخص التجارية ",
      title002: " الرخص الإنشائية",
      title003: " الشهادات الصحية ",

      title004: "  إصدار رخصة تجارية ",
      url004:
        "https://balady.gov.sa/ar/services/%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9",
      title005: "  إصدار رخصة بناء ",
      url005:
        "https://balady.gov.sa/ar/services/%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%A8%D9%86%D8%A7%D8%A1",
      title006: " إصدار شهادة صحية ",
      url006:
        "https://balady.gov.sa/ar/services/%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D8%B5%D8%AD%D9%8A%D8%A9",
      title007: " تجديد رخصة نشاط تجاري",
      url007:
        "https://balady.gov.sa/ar/services/%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9",
      title008: " خدمة إصدار رخصة تسوير أراضي فضاء",
      url008:
        "https://balady.gov.sa/ar/services/%D8%AE%D8%AF%D9%85%D8%A9-%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%AA%D8%B3%D9%88%D9%8A%D8%B1-%D8%A3%D8%B1%D8%A7%D8%B6%D9%8A-%D9%81%D8%B6%D8%A7%D8%A1",
      title009: " تجديد شهادة صحية",
      url009:
        "https://balady.gov.sa/ar/services/%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D8%B5%D8%AD%D9%8A%D8%A9",
      title0010: " إلغاء رخصة نشاط تجاري ",
      url0010:
        "https://balady.gov.sa/ar/services/%D8%A5%D9%84%D8%BA%D8%A7%D8%A1-%D8%B1%D8%AE%D8%B5%D8%A9-%D9%86%D8%B4%D8%A7%D8%B7-%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A",

      title0001: " خدمات تنسيق المشروعات ",
      title0002: " خدمات التقارير المساحية ",
      title0003: "الهوية العقارية",

      title0004: "  خدمات تنسيق أعمال البنية التحتية ",
      url0004:
        "https://balady.gov.sa/ar/products/%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D8%AA%D9%86%D8%B3%D9%8A%D9%82-%D8%A3%D8%B9%D9%85%D8%A7%D9%84-%D8%A7%D9%84%D8%A8%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D8%AD%D8%AA%D9%8A%D8%A9",
      title0005: " إصدار تقرير مساحي ",
      url0005:
        "https://balady.gov.sa/ar/services/%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1-%D8%AA%D9%82%D8%B1%D9%8A%D8%B1-%D9%85%D8%B3%D8%A7%D8%AD%D9%8A-1",
      title0006: " ربط صك إلكتروني بالهوية العقارية ",
      url0006:
        "https://balady.gov.sa/ar/services/%D8%B1%D8%A8%D8%B7-%D8%B5%D9%83-%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A-%D8%A8%D8%A7%D9%84%D9%87%D9%88%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%8A%D8%A9",
      title0007: " خدمات تنسيق المشروعات الكبرى",
      url0007:
        "https://balady.gov.sa/ar/products/%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D8%AA%D9%86%D8%B3%D9%8A%D9%82-%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%88%D8%B9%D8%A7%D8%AA-%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89",
    },

    {
      title: "  الاستعلامات ",
      id: "4",
      url: "",
      title1: " الاستعلامات العامة ",
      title2: "  الأراضي والبناء ",
      title3: " الاستعلامات التجارية ",
      title4: " الاستعلام عن المخالفة للإجراءات الاحترازية ",
      url4: "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D9%84%D9%81%D8%A9-%D9%84%D9%84%D8%A5%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D8%B1%D8%A7%D8%B2%D9%8A%D8%A9",
      title5: " استعلام عن رخصة بناء ",
      url5: "https://balady.gov.sa/ar/services/%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%A8%D9%86%D8%A7%D8%A1",
      title6: "استعلام عن رخصة نشاط تجاري ",
      url6: "https://new.balady.gov.sa/ar/services/%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%B1%D8%AE%D8%B5%D8%A9-%D9%86%D8%B4%D8%A7%D8%B7-%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A",
      title7: " حاسبة الرسوم المعلوماتية ",
      url7: "https://balady.gov.sa/ar/services/%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%D9%8A%D8%A9",
      title8: " اشتراطات إيصال الخدمات الكهربائي",
      url8: "https://balady.gov.sa/ar/services/%D8%A7%D8%B4%D8%AA%D8%B1%D8%A7%D8%B7%D8%A7%D8%AA-%D8%A5%D9%8A%D8%B5%D8%A7%D9%84-%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A%D8%A9",
      title9: " الأنشطة التجارية والاشتراطات البلدية ",
      url9: "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A3%D9%86%D8%B4%D8%B7%D8%A9-%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D8%A7%D8%B4%D8%AA%D8%B1%D8%A7%D8%B7%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D9%84%D8%AF%D9%8A%D8%A9",
      title10: " الاستعلام عن المكاتب الهندسية",
      url10:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%A7%D9%84%D9%85%D9%83%D8%A7%D8%AA%D8%A8-%D8%A7%D9%84%D9%87%D9%86%D8%AF%D8%B3%D9%8A%D8%A9",
      title11: " لمستكشف الجغرافي ",
      url11:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%83%D8%B4%D9%81-%D8%A7%D9%84%D8%AC%D8%BA%D8%B1%D8%A7%D9%81%D9%8A",
      title011: " الاستعلام عن مسارات العربات المتجولة ",
      url011:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%85%D8%B3%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AA%D8%AC%D9%88%D9%84%D8%A9",
      title12: " الاستعلام عن عقود النظافة ",
      url12:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%B9%D9%82%D9%88%D8%AF-%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D9%81%D8%A9",
      title13: "  مستكشف التغطية لخدمات البنية التحتية ",
      url13:
        "https://balady.gov.sa/ar/services/%D9%85%D8%B3%D8%AA%D9%83%D8%B4%D9%81-%D8%A7%D9%84%D8%AA%D8%BA%D8%B7%D9%8A%D8%A9-%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D8%AD%D8%AA%D9%8A%D8%A9",
      title14: " أسواق المتاجر المتنقلة ",
      url14:
        "https://balady.gov.sa/ar/services/%D8%A3%D8%B3%D9%88%D8%A7%D9%82-%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%AC%D8%B1-%D8%A7%D9%84%D9%85%D8%AA%D9%86%D9%82%D9%84%D8%A9",
      title15: " الاستعلام عن قرار مساحي ",
      url15:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%82%D8%B1%D8%A7%D8%B1-%D9%85%D8%B3%D8%A7%D8%AD%D9%8A",
      title16: " الاستعلام عن الإيقافات ",
      url16:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%A7%D9%84%D8%A5%D9%8A%D9%82%D8%A7%D9%81%D8%A7%D8%AA",
      title17: "  الاستعلام عن المخالفات ",
      url17:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D9%84%D9%81%D8%A7%D8%AA",

      title001: " خدمات إكرام الموتى ",
      title002: " الدليل التنظيمي للوحات التجارية",
      url002:
        "https://balady.gov.sa/ar/products/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%AA%D9%86%D8%B8%D9%8A%D9%85%D9%8A-%D9%84%D9%84%D9%88%D8%AD%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9",
      title004: " الاستعلام عن مقدمي خدمات نقل وتجهيز الموتى (الجهات الخيرية)",
      url004:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%85%D9%82%D8%AF%D9%85%D9%8A-%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D9%86%D9%82%D9%84-%D9%88%D8%AA%D8%AC%D9%87%D9%8A%D8%B2-%D8%A7%D9%84%D9%85%D9%88%D8%AA%D9%89-%D8%A7%D9%84%D8%AC%D9%87%D8%A7%D8%AA-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1%D9%8A%D8%A9",
      title007: " الاستعلام عن قبر متوفي ",
      url007:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D9%82%D8%A8%D8%B1-%D9%85%D8%AA%D9%88%D9%81%D9%8A",
      title0010: " طباعة شهادة دفن",
      url0010:
        "https://balady.gov.sa/ar/services/%D8%B7%D8%A8%D8%A7%D8%B9%D8%A9-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D8%AF%D9%81%D9%86",
      title0011: " الاستعلام عن المقابر ",
      url0011:
        "https://balady.gov.sa/ar/services/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B9%D9%84%D8%A7%D9%85-%D8%B9%D9%86-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D8%B1",
    },

    {
      title: " المنصات",
      id: "5",
      url: "",
      title1: " بوابة الفرص الاستثمارية ",
      url1: "https://furas.momra.gov.sa/",
      title2: " المنصات التفاعلية",
      url2: " https://engage.balady.gov.sa/",
    },

    {
      title: " تواصل معنا",
      id: "6",
      url: "",
      title1: "  اتصل بنا  ",
      url1: "https://balady.gov.sa/ar/form/contact-us",
      title2: "بلاغ عن فساد  ",
      url2: "https://balady.gov.sa/ar/node/11211",
      title3: " الأسئلة الشائعة  ",
      url3: "https://balady.gov.sa/ar/faq",
      title4: " الدعم الفني بلغة الإشارة ",
      url4: "https://deaf.dga.gov.sa/",
      title5: "  دليل الأمانات  ",
      url5: "https://balady.gov.sa/ar/branches",
      title6: " وسائل التواصل الإجتماعي  ",
      url6: "https://balady.gov.sa/ar/e_participation/11022",
      title7: "  حجز موعد إلكتروني  ",
      url7: "https://balady.gov.sa/ar/services/%D8%AD%D8%AC%D8%B2-%D9%85%D9%88%D8%B9%D8%AF-%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A",
    },
  ];

  return (
    <Navbar expand="lg" className="main">
      <Container fluid>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Link to="https://balady.gov.sa/ar">
          <img src="/logo.svg" alt="" className="  img" />
        </Link>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto w-100" dir="rtl">
            {lists.map((list) => (
              <NavDropdown
                title={list.title}
                id="basic-nav-dropdown"
                key={list.id}
                dir="rtl"
              >
                <div
                  className=" main2  d-flex"
                  style={{
                    justifyContent: "space-between",
                    textAlign: "right",
                  }}
                >
                  <div>
                    {list.title1 && (
                      <NavDropdown.Item href={list.url1} dir="rtl">
                        {list.title1}
                      </NavDropdown.Item>
                    )}
                    {list.title4 && (
                      <NavDropdown.Item href={list.url4}>
                        {list.title4}
                      </NavDropdown.Item>
                    )}
                    {list.title7 && (
                      <NavDropdown.Item href={list.url7}>
                        {list.title7}
                      </NavDropdown.Item>
                    )}
                    {list.title10 && (
                      <NavDropdown.Item href={list.url10}>
                        {list.title10}
                      </NavDropdown.Item>
                    )}
                    {list.title12 && (
                      <NavDropdown.Item href={list.url12}>
                        {list.title12}
                      </NavDropdown.Item>
                    )}
                    {list.title14 && (
                      <NavDropdown.Item href={list.url14}>
                        {list.title14}
                      </NavDropdown.Item>
                    )}
                    {list.title16 && (
                      <NavDropdown.Item href={list.url16}>
                        {list.title16}
                      </NavDropdown.Item>
                    )}
                    {list.title17 && (
                      <NavDropdown.Item href={list.url17}>
                        {list.title17}
                      </NavDropdown.Item>
                    )}
                    {list.title18 && (
                      <NavDropdown.Item href={list.url18}>
                        {list.title18}
                      </NavDropdown.Item>
                    )}
                    {list.title19 && (
                      <NavDropdown.Item href={list.url18}>
                        {list.title19}
                      </NavDropdown.Item>
                    )}
                    {list.title20 && (
                      <NavDropdown.Item href={list.url20}>
                        {list.title20}
                      </NavDropdown.Item>
                    )}
                    {list.title21 && (
                      <NavDropdown.Item href={list.url21}>
                        {list.title21}
                      </NavDropdown.Item>
                    )}
                  </div>

                  <div style={{ margin: "0 10px" }}>
                    {list.title2 && (
                      <NavDropdown.Item href={list.url2}>
                        {list.title2}
                      </NavDropdown.Item>
                    )}
                    {list.title5 && (
                      <NavDropdown.Item href={list.url5}>
                        {list.title5}
                      </NavDropdown.Item>
                    )}
                    {list.title8 && (
                      <NavDropdown.Item href={list.url8}>
                        {list.title8}
                      </NavDropdown.Item>
                    )}
                    {list.title11 && (
                      <NavDropdown.Item href={list.url11}>
                        {list.title11}
                      </NavDropdown.Item>
                    )}
                    {list.title13 && (
                      <NavDropdown.Item href={list.url13}>
                        {list.title13}
                      </NavDropdown.Item>
                    )}
                    {list.title15 && (
                      <NavDropdown.Item href={list.url15}>
                        {list.title15}
                      </NavDropdown.Item>
                    )}
                  </div>
                  <div>
                    {list.title3 && (
                      <NavDropdown.Item href={list.url3}>
                        {list.title3}
                      </NavDropdown.Item>
                    )}
                    {list.title6 && (
                      <NavDropdown.Item href={list.url6}>
                        {list.title6}
                      </NavDropdown.Item>
                    )}
                    {list.title9 && (
                      <NavDropdown.Item href={list.url9}>
                        {list.title9}
                      </NavDropdown.Item>
                    )}
                    {list.title011 && (
                      <NavDropdown.Item href={list.url001}>
                        {list.title011}
                      </NavDropdown.Item>
                    )}
                    {list.title015 && (
                      <NavDropdown.Item href={list.url015}>
                        {list.title015}
                      </NavDropdown.Item>
                    )}
                    {list.title016 && (
                      <NavDropdown.Item href={list.url016}>
                        {list.title016}
                      </NavDropdown.Item>
                    )}
                  </div>
                </div>

                <div
                  className=" main2  d-flex"
                  style={{
                    justifyContent: "space-between",
                    textAlign: "right",
                  }}
                >
                  <div>
                    {list.title001 && (
                      <NavDropdown.Item href={list.url001} dir="rtl">
                        {list.title001}
                      </NavDropdown.Item>
                    )}
                    {list.title004 && (
                      <NavDropdown.Item href={list.url004}>
                        {list.title004}
                      </NavDropdown.Item>
                    )}
                    {list.title007 && (
                      <NavDropdown.Item href={list.url007}>
                        {list.title007}
                      </NavDropdown.Item>
                    )}
                    {list.title0010 && (
                      <NavDropdown.Item href={list.url0010}>
                        {" "}
                        {list.title0010}
                      </NavDropdown.Item>
                    )}
                    {list.title0011 && (
                      <NavDropdown.Item href={list.url0011}>
                        {list.title0011}
                      </NavDropdown.Item>
                    )}
                  </div>

                  <div style={{ margin: "0 10px" }}>
                    {list.title002 && (
                      <NavDropdown.Item href={list.url002}>
                        {list.title002}
                      </NavDropdown.Item>
                    )}
                    {list.title005 && (
                      <NavDropdown.Item href={list.url005}>
                        {list.title005}
                      </NavDropdown.Item>
                    )}
                    {list.title008 && (
                      <NavDropdown.Item href={list.url008}>
                        {list.title008}
                      </NavDropdown.Item>
                    )}
                  </div>
                  <div>
                    {list.title003 && (
                      <NavDropdown.Item href={list.url003}>
                        {list.title003}
                      </NavDropdown.Item>
                    )}
                    {list.title006 && (
                      <NavDropdown.Item href={list.url006}>
                        {list.title006}
                      </NavDropdown.Item>
                    )}
                    {list.title009 && (
                      <NavDropdown.Item href={list.url009}>
                        {list.title009}
                      </NavDropdown.Item>
                    )}
                  </div>
                </div>

                <div
                  className=" main2  d-flex"
                  style={{
                    justifyContent: "space-between",
                    textAlign: "right",
                  }}
                >
                  <div>
                    {list.title0001 && (
                      <NavDropdown.Item href={list.url0001} dir="rtl">
                        {list.title0001}
                      </NavDropdown.Item>
                    )}
                    {list.title0004 && (
                      <NavDropdown.Item href={list.url0004}>
                        {list.title0004}
                      </NavDropdown.Item>
                    )}
                    {list.title0007 && (
                      <NavDropdown.Item href={list.url0007}>
                        {list.title0007}
                      </NavDropdown.Item>
                    )}
                    {list.title00010 && (
                      <NavDropdown.Item href={list.url00010}>
                        {list.title00010}
                      </NavDropdown.Item>
                    )}
                  </div>

                  <div style={{ margin: "0 10px" }}>
                    {list.title0002 && (
                      <NavDropdown.Item href={list.url0002}>
                        {list.title0002}
                      </NavDropdown.Item>
                    )}
                    {list.title0005 && (
                      <NavDropdown.Item href={list.url0005}>
                        {list.title0005}
                      </NavDropdown.Item>
                    )}
                    {list.title0008 && (
                      <NavDropdown.Item href={list.url0008}>
                        {list.title0008}
                      </NavDropdown.Item>
                    )}
                  </div>
                  <div>
                    {list.title0003 && (
                      <NavDropdown.Item href={list.url0003}>
                        {list.title0003}
                      </NavDropdown.Item>
                    )}
                    {list.title0006 && (
                      <NavDropdown.Item href={list.url0006}>
                        {list.title0006}
                      </NavDropdown.Item>
                    )}
                    {list.title0009 && (
                      <NavDropdown.Item href={list.url0009}>
                        {list.title0009}
                      </NavDropdown.Item>
                    )}
                  </div>
                </div>
              </NavDropdown>
            ))}
            {isAdminUser && (
              <div className="p-2 me-auto d-flex align-items-center justify-content-center">
                <Link
                  to="change-password"
                  className="border border-light rounded-2 text-light fw-bold p-2 text-decoration-none align-self-center"
                >
                  {"تغيير كلمة السر"}
                </Link>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
