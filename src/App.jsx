import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "planning-engine-project-v1";
const PROJECT_LIST_KEY = "planning-engine-project-list-v1";

const SIDO_OPTIONS = [
  "서울특별시",
  "부산광역시",
  "대구광역시",
  "인천광역시",
  "광주광역시",
  "대전광역시",
  "울산광역시",
  "세종특별자치시",
  "경기도",
  "강원특별자치도",
  "충청북도",
  "충청남도",
  "전북특별자치도",
  "전라남도",
  "경상북도",
  "경상남도",
  "제주특별자치도",
];

const ADDRESS_DATA = {
  서울특별시: {
    종로구: ["청운동", "효자동", "사직동", "삼청동"],
    중구: ["인현동2가", "을지로1가", "충무로1가", "명동1가"],
    용산구: ["한남동", "이태원동", "한강로동"],
    성동구: ["성수동1가", "성수동2가", "행당동"],
    광진구: ["자양동", "구의동", "화양동"],
    동대문구: ["장안동", "전농동", "청량리동"],
    중랑구: ["상봉동", "면목동", "묵동"],
    성북구: ["길음동", "정릉동", "돈암동"],
    강북구: ["미아동", "수유동", "번동"],
    도봉구: ["창동", "쌍문동", "방학동"],
    노원구: ["상계동", "중계동", "하계동"],
    은평구: ["불광동", "응암동", "진관동"],
    서대문구: ["홍제동", "연희동", "북가좌동"],
    마포구: ["합정동", "상암동", "공덕동"],
    양천구: ["목동", "신정동", "신월동"],
    강서구: ["마곡동", "화곡동", "등촌동"],
    구로구: ["구로동", "신도림동", "고척동"],
    금천구: ["가산동", "독산동", "시흥동"],
    영등포구: ["여의도동", "문래동", "당산동"],
    동작구: ["사당동", "노량진동", "상도동"],
    관악구: ["봉천동", "신림동", "남현동"],
    서초구: ["서초동", "반포동", "잠원동"],
    강남구: ["역삼동", "삼성동", "대치동", "논현동"],
    송파구: ["잠실동", "문정동", "가락동"],
    강동구: ["천호동", "암사동", "길동"],
  },

  부산광역시: {
    중구: ["중앙동", "남포동"],
    서구: ["동대신동", "서대신동"],
    동구: ["초량동", "범일동"],
    부산진구: ["부전동", "전포동"],
    해운대구: ["우동", "중동", "좌동"],
    수영구: ["광안동", "남천동"],
    남구: ["대연동", "용호동"],
  },

  대구광역시: {
    중구: ["동성로", "삼덕동"],
    수성구: ["범어동", "만촌동"],
    달서구: ["상인동", "죽전동"],
  },

  인천광역시: {
    연수구: ["송도동", "동춘동"],
    남동구: ["구월동", "논현동"],
    부평구: ["부평동", "삼산동"],
  },

  광주광역시: {
    서구: ["치평동", "금호동"],
    북구: ["용봉동", "일곡동"],
  },

  대전광역시: {
    서구: ["둔산동", "탄방동"],
    유성구: ["봉명동", "궁동"],
  },

  울산광역시: {
    남구: ["삼산동", "달동"],
    중구: ["성남동", "우정동"],
  },

  세종특별자치시: {
    세종시: ["어진동", "나성동", "도담동"],
  },

  경기도: {
    성남시: ["분당동", "정자동", "서현동"],
    수원시: ["영통동", "인계동", "권선동"],
    용인시: ["상현동", "죽전동", "풍덕천동"],
    고양시: ["백석동", "화정동", "주엽동"],
    화성시: ["동탄동", "병점동"],
    부천시: ["상동", "중동"],
    안양시: ["평촌동", "관양동"],
    남양주시: ["다산동", "별내동"],
  },

  강원특별자치도: {
    춘천시: ["퇴계동", "석사동"],
    원주시: ["단계동", "무실동"],
  },

  충청북도: {
    청주시: ["복대동", "율량동"],
    충주시: ["연수동", "칠금동"],
  },

  충청남도: {
    천안시: ["불당동", "두정동"],
    아산시: ["탕정동", "배방읍"],
  },

  전북특별자치도: {
    전주시: ["효자동", "중화산동"],
    군산시: ["수송동", "나운동"],
  },

  전라남도: {
    목포시: ["상동", "옥암동"],
    순천시: ["조례동", "연향동"],
  },

  경상북도: {
    포항시: ["두호동", "죽도동"],
    구미시: ["인동동", "송정동"],
  },

  경상남도: {
    창원시: ["상남동", "용호동"],
    김해시: ["장유동", "내동"],
  },

  제주특별자치도: {
    제주시: ["연동", "노형동"],
    서귀포시: ["대정읍", "중문동"],
  },
};

const USE_OPTIONS = [
  "업무시설",
  "판매시설",
  "숙박시설",
  "근린생활시설",
  "지하주차장",
];

const USE_LAW_GUIDES = {
  업무시설: [
    {
      law: "건축법",
      article: "제64조",
      description: "직통계단 및 피난시설 검토"
    },
    {
      law: "건축물의 설비기준 등에 관한 규칙",
      article: "제5조",
      description: "승강기 설치 기준"
    },
    {
      law: "주차장법 시행령",
      article: "제6조",
      description: "업무시설 부설주차장 설치기준"
    }
  ],

  판매시설: [
    {
      law: "건축법 시행령",
      article: "제34조",
      description: "직통계단 및 피난거리 기준"
    },
    {
      law: "화재의 예방 및 안전관리에 관한 법률",
      article: "제12조",
      description: "소방시설 및 피난안전 검토"
    },
    {
      law: "주차장법 시행령",
      article: "제6조",
      description: "판매시설 부설주차장 설치기준"
    }
  ],

  숙박시설: [
    {
      law: "공중위생관리법",
      article: "제3조",
      description: "숙박업 인허가 기준"
    },
    {
      law: "건축법 시행령",
      article: "제46조",
      description: "피난 및 방화구획 기준"
    },
    {
      law: "관광진흥법",
      article: "제4조",
      description: "관광숙박시설 등록 기준"
    }
  ],

  근린생활시설: [
    {
      law: "건축법 시행령",
      article: "별표1",
      description: "근린생활시설 용도분류 기준"
    },
    {
      law: "주차장법 시행령",
      article: "제6조",
      description: "근린생활시설 주차기준"
    }
  ],

  지하주차장: [
    {
      law: "주차장법",
      article: "제19조",
      description: "부설주차장 설치 기준"
    },
    {
      law: "건축물의 피난·방화구조 등의 기준에 관한 규칙",
      article: "제14조",
      description: "지하층 피난 및 방화 기준"
    }
  ]
};

function SectionCard({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
      <div className="mb-5">
        <div className="text-2xl font-bold">{title}</div>
        {subtitle && (
          <div className="text-sm text-slate-500 mt-1">{subtitle}</div>
        )}
      </div>

      {children}
    </div>
  );
}

function getFloorLabel(value) {
  if (value < 0) return `B${Math.abs(value)}`;
  return `${value}F`;
}

function normalizeLawName(name) {
  const lawMap = {
    "서울시 도시계획 조례": "서울특별시 도시계획 조례",
    "서울시 건축 조례": "서울특별시 건축 조례",
    "국토계획법": "국토의 계획 및 이용에 관한 법률",
    "건축법 시행령": "건축법 시행령",
    "주차장법 시행령": "주차장법 시행령",
  };

  return lawMap[name] || name;
}

function getLawLink(name, article = "") {
  const normalizedName = normalizeLawName(name);

  const query = `${normalizedName} ${article}`
    .replace(/\s+/g, " ")
    .trim();

  const isLocalOrdinance =
    normalizedName.includes("조례") ||
    normalizedName.includes("규칙") ||
    normalizedName.includes("자치법규");

  if (isLocalOrdinance) {
    return `https://www.elis.go.kr/search/search.do?query=${encodeURIComponent(normalizedName)}`;
  }

  return `https://www.law.go.kr/lsSc.do?query=${encodeURIComponent(query)}`;
}

function getEumLink(sido, sigungu, dong, jibun) {
  const query = [sido, sigungu, dong, jibun]
    .filter(Boolean)
    .join(" ");

  return `https://www.eum.go.kr/web/ar/lu/luLandDet.jsp?query=${encodeURIComponent(
    query
  )}`;
}


function getLawCenterLink() {
  return "https://www.law.go.kr";
}

function getSeoulLawLink() {
  return "https://legal.seoul.go.kr";
}

function getSewoonPlanLink() {
  return "https://news.seoul.go.kr/citybuild/archives/522003";
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [projectTitle, setProjectTitle] = useState(
    "[DEMO] 세운지구 복합개발 프로젝트"
  );

  const [siteAddress, setSiteAddress] = useState(
    "서울시 중구 인현동2가 190-1 일대"
  );

  const [siteSido, setSiteSido] = useState("서울특별시");
  const [siteSigungu, setSiteSigungu] = useState("중구");
  const [siteDong, setSiteDong] = useState("인현동2가");

  const currentSigunguOptions =
    Object.keys(ADDRESS_DATA[siteSido] || {});

  const currentDongOptions =
    ADDRESS_DATA[siteSido]?.[siteSigungu] || [];
  const [siteJibun, setSiteJibun] = useState("190-1");

  useEffect(() => {
    const combinedAddress = [
      siteSido,
      siteSigungu,
      siteDong,
      siteJibun,
    ]
      .filter(Boolean)
      .join(" ");

    setSiteAddress(combinedAddress);
  }, [siteSido, siteSigungu, siteDong, siteJibun]);

  const [siteArea, setSiteArea] = useState(20449.4);
  const [buildingArea, setBuildingArea] = useState(9800);
  const [buildingCoverageLimit, setBuildingCoverageLimit] = useState(60);
  const [baseFarLimit, setBaseFarLimit] = useState(1200);
  const [publicOpenSpaceArea, setPublicOpenSpaceArea] = useState(1000);
  const [lawReferences, setLawReferences] = useState([
    {
      law: "건축법",
      article: "제56조"
    },
    {
      law: "주차장법",
      article: "시행령 제6조"
    },
    {
      law: "국토의 계획 및 이용에 관한 법률",
      article: "제77조"
    }
  ]);

  const [farIncentives, setFarIncentives] = useState([
    {
      name: "공개공지",
      bonus: 120,
      law: "서울시 도시계획 조례"
    },
    {
      name: "특별계획구역",
      bonus: 80,
      law: "세운재정비촉진계획"
    }
  ]);
  

  const [floorPrograms, setFloorPrograms] = useState(() => {
    if (typeof window === "undefined") return [];

    const saved = window.localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.floorPrograms) return parsed.floorPrograms;
      } catch (e) {
        // production-safe
      }
    }

    return [
      {
        start: -2,
        end: 5,
        use: "판매시설",
        floorArea: 2250,
        area: 18000,
        parkingUnit: 150,
      },
      {
        start: 6,
        end: 18,
        use: "업무시설",
        floorArea: 3460,
        area: 45000,
        parkingUnit: 100,
      },
      {
        start: 19,
        end: 30,
        use: "숙박시설",
        floorArea: 2915,
        area: 35000,
        parkingUnit: 45,
      },
      {
        start: -6,
        end: -3,
        use: "지하주차장",
        floorArea: 4000,
        area: 16000,
        parkingUnit: 0,
      },
    ];
  });

  const [projectSlots, setProjectSlots] = useState([]);
  const [lastSavedAt, setLastSavedAt] = useState("");

  const sortedFloorPrograms = useMemo(() => {
    return [...floorPrograms]
      .map((item, index) => ({ ...item, originalIndex: index }))
      .sort((a, b) => a.start - b.start);
  }, [floorPrograms]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const saved = JSON.parse(
      window.localStorage.getItem(PROJECT_LIST_KEY) || "[]"
    );

    setProjectSlots(saved);
  }, []);

 useEffect(() => {
  if (typeof window === "undefined") return;

  const saveTimeout = setTimeout(() => {
    const payload = {
      projectTitle,
      siteAddress,
      siteArea,
      buildingArea,
      buildingCoverageLimit,
      baseFarLimit,
      floorPrograms,
    };

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(payload)
    );

    const now = new Date();

    setLastSavedAt(
      now.toLocaleTimeString()
    );
  }, 300);

  return () => clearTimeout(saveTimeout);

}, [
  projectTitle,
  siteAddress,
  siteArea,
  buildingArea,
  buildingCoverageLimit,
  baseFarLimit,
  floorPrograms,
]);

  const totalGrossArea = useMemo(() => {
    return floorPrograms.reduce((sum, item) => sum + Number(item.area || 0), 0);
  }, [floorPrograms]);

  const buildingCoverage = useMemo(() => {
    const safeSiteArea = Number(siteArea || 0);
    const safeBuildingArea = Number(buildingArea || 0);

    if (safeSiteArea <= 0) return "0.0";

    return ((safeBuildingArea / safeSiteArea) * 100).toFixed(1);
  }, [buildingArea, siteArea]);

  const floorAreaRatio = useMemo(() => {
    const safeSiteArea = Number(siteArea || 0);

    if (safeSiteArea <= 0) return "0.0";

    return ((totalGrossArea / safeSiteArea) * 100).toFixed(1);
  }, [totalGrossArea, siteArea]);

  const autoFarIncentives = useMemo(() => {
    const incentives = [];

    const publicOpenBonus = Math.min(
      200,
      Math.round(Number(publicOpenSpaceArea || 0) / 20)
    );

    if (publicOpenBonus > 0) {
      incentives.push({
        name: "공개공지 인센티브",
        bonus: publicOpenBonus,
        law: "서울시 도시계획 조례",
        article: "제55조",
        description: `공개공지 ${publicOpenSpaceArea.toLocaleString()}㎡ 반영`,
      });
    }

    const hasCommercialProgram = floorPrograms.some(
      (item) =>
        item.use === "판매시설" ||
        item.use === "업무시설" ||
        item.use === "숙박시설"
    );

    if (hasCommercialProgram) {
      incentives.push({
        name: "도심 복합용도 개발",
        bonus: 120,
        law: "국토계획법",
        article: "제78조",
        description: "복합용도 개발 가산 검토",
      });
    }

    if (totalGrossArea >= 100000) {
      incentives.push({
        name: "대규모 개발 인센티브",
        bonus: 80,
        law: "서울시 도시계획 조례",
        article: "제56조",
        description: "연면적 100,000㎡ 이상",
      });
    }

    return incentives;
  }, [publicOpenSpaceArea, floorPrograms, totalGrossArea]);

  const totalFarBonus = useMemo(() => {
    return autoFarIncentives.reduce(
      (sum, item) => sum + Number(item.bonus || 0),
      0
    );
  }, [autoFarIncentives]);

  const maxFarLimit = useMemo(() => {
    return Number(baseFarLimit) + Number(totalFarBonus);
  }, [baseFarLimit, totalFarBonus]);

  const totalParking = useMemo(() => {
    return Math.round(
      floorPrograms.reduce((sum, item) => {
        if (item.use === "지하주차장") return sum;

        const parkingCount =
          item.parkingUnit > 0
            ? item.area / item.parkingUnit
            : 0;

        return sum + parkingCount;
      }, 0)
    );
  }, [floorPrograms]);

  const parkingSummaryByUse = useMemo(() => {
    const grouped = {};

    floorPrograms.forEach((item) => {
      if (item.use === "지하주차장") {
        return;
      }

      const parkingCount =
        item.parkingUnit > 0
          ? Math.round(item.area / item.parkingUnit)
          : 0;

      if (!grouped[item.use]) {
        grouped[item.use] = {
          area: 0,
          parking: 0,
        };
      }

      grouped[item.use].area += Number(item.area || 0);
      grouped[item.use].parking += parkingCount;
    });

    return grouped;
  }, [floorPrograms]);

  const legalParkingCalculation = useMemo(() => {
    const inferredZoning =
      siteDong.includes("인현") ||
      siteDong.includes("을지로") ||
      siteDong.includes("충무로")
        ? "중심상업지역"
        : "일반상업지역";

    return floorPrograms
      .filter((item) => item.use !== "지하주차장")
      .map((item) => {
        const regionMultiplier =
          inferredZoning === "중심상업지역"
            ? 0.9
            : 1;

        const standardMap = {
          판매시설: 150,
          업무시설: 100,
          숙박시설: 80,
          근린생활시설: 134,
        };

        const baseUnit = standardMap[item.use] || 100;

        const adjustedUnit = Math.round(baseUnit * regionMultiplier);

        const requiredParking = Math.ceil(
          Number(item.area || 0) / adjustedUnit
        );

        const disabledParking = Math.max(
          1,
          Math.ceil(requiredParking * 0.03)
        );

        const evParking = Math.max(
          1,
          Math.ceil(requiredParking * 0.05)
        );

        return {
          ...item,
          legalUnit: adjustedUnit,
          requiredParking,
          disabledParking,
          evParking,
          legalLaw: "주차장법 시행령 제6조",
        };
      });
  }, [floorPrograms, siteDong]);

  const stairCalculation = useMemo(() => {
    const aboveGroundPrograms = floorPrograms.filter((item) => item.end >= 1);

    const highestFloor = Math.max(
      ...aboveGroundPrograms.map((item) => item.end),
      0
    );

    const requiredStairs =
      highestFloor >= 30
        ? 4
        : highestFloor >= 20
          ? 3
          : 2;

    const specialEvacuationRequired = highestFloor >= 30;

    return {
      requiredStairs,
      specialEvacuationRequired,
      evacuationDistance:
        totalGrossArea >= 100000 ? "40m 이하 권장" : "50m 이하 검토",
    };
  }, [floorPrograms, totalGrossArea]);

  const sunlightAnalysis = useMemo(() => {
    const aboveGroundPrograms = floorPrograms.filter((item) => item.end >= 1);

    const highestFloor = Math.max(
      ...aboveGroundPrograms.map((item) => item.end),
      0
    );

    return {
      applicable: highestFloor >= 15,
      status:
        highestFloor >= 30
          ? "일조 및 스카이라인 집중 검토"
          : highestFloor >= 15
            ? "일조사선 검토 필요"
            : "일반 검토",
    };
  }, [floorPrograms]);

  const landscapeAreaCalculation = useMemo(() => {
    const requiredLandscape = Math.round(siteArea * 0.15);

    return {
      requiredLandscape,
      law: "건축법 제42조",
    };
  }, [siteArea]);

  const passengerElevatorCount = useMemo(() => {
    return Math.max(2, Math.ceil(totalGrossArea / 15000));
  }, [totalGrossArea]);

  const emergencyElevatorCount = useMemo(() => {
    return totalGrossArea >= 30000 ? 1 : 0;
  }, [totalGrossArea]);

  const evacuationElevatorCount = useMemo(() => {
    return totalGrossArea >= 50000 ? 1 : 0;
  }, [totalGrossArea]);

  const autoLawGuides = useMemo(() => {
    const usedPrograms = [...new Set(floorPrograms.map((item) => item.use))];

    return usedPrograms.flatMap((use) =>
      (USE_LAW_GUIDES[use] || []).map((lawItem) => ({
        use,
        ...lawItem,
      }))
    );
  }, [floorPrograms]);

  const stackDiagramData = useMemo(() => {
    return [...sortedFloorPrograms]
      .sort((a, b) => b.start - a.start)
      .map((item) => ({
        ...item,
        label: `${getFloorLabel(item.start)} ~ ${getFloorLabel(item.end)}`,
      }));
  }, [sortedFloorPrograms]);

  const rentableAreaByUse = useMemo(() => {
    return floorPrograms
      .filter((item) => item.use !== "지하주차장")
      .map((item) => {
        const exclusiveRate =
          item.use === "업무시설"
            ? 62
            : item.use === "판매시설"
              ? 78
              : item.use === "숙박시설"
                ? 72
                : 65;

        const coreRate =
          item.use === "업무시설"
            ? 18
            : item.use === "판매시설"
              ? 10
              : item.use === "숙박시설"
                ? 15
                : 15;

        const commonRate = 100 - exclusiveRate - coreRate;

        const rentableArea = Math.round(
          item.area * (exclusiveRate / 100)
        );

        return {
          ...item,
          exclusiveRate,
          coreRate,
          commonRate,
          rentableArea,
        };
      });
  }, [floorPrograms]);

  const hotelRoomEstimate = useMemo(() => {
    const hotelProgram = floorPrograms.find(
      (item) => item.use === "숙박시설"
    );

    if (!hotelProgram) return null;

    return Math.round(hotelProgram.area / 45);
  }, [floorPrograms]);

  const officeEfficiency = useMemo(() => {
    const officeProgram = floorPrograms.find(
      (item) => item.use === "업무시설"
    );

    if (!officeProgram) return null;

    return 62;
  }, [floorPrograms]);

  const zoningSummary = useMemo(() => {
    const aboveGroundPrograms = floorPrograms.filter((item) => item.end >= 1);

    const highestFloor = Math.max(
      ...aboveGroundPrograms.map((item) => item.end),
      0
    );

    const undergroundFloor = Math.abs(
      Math.min(...floorPrograms.map((item) => item.start), 0)
    );

    const grouped = {};

    floorPrograms.forEach((item) => {
      if (!grouped[item.use]) {
        grouped[item.use] = 0;
      }

      grouped[item.use] += Number(item.area || 0);
    });

    const dominantUse = Object.entries(grouped)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    return {
      highestFloor,
      undergroundFloor,
      dominantUse,
    };
  }, [floorPrograms]);

  const siteAnalysis = useMemo(() => {
    const fullAddress = `${siteSido} ${siteSigungu} ${siteDong}`;

    const isSewoonArea =
      siteDong.includes("인현") ||
      siteDong.includes("을지로") ||
      siteDong.includes("충무로");

    const isHistoricDowntown =
      siteSigungu.includes("중구") ||
      siteSigungu.includes("종로구");

    const isGangnamArea =
      siteSigungu.includes("강남") ||
      siteSigungu.includes("서초");

    let zoning = "일반상업지역";
    let districtUnit = "일반상업지역";
    let specialDistrict = "해당없음";
    let landscapeReview = "일반 경관 검토";
    let districtPlan = "일반 도시관리계획";

    if (isSewoonArea) {
      zoning = "중심상업지역";
      districtUnit = "세운재정비촉진지구";
      specialDistrict = "세운 특별계획구역";
      districtPlan = "세운재정비촉진계획";
      landscapeReview = "역사도심 및 스카이라인 검토";
    }

    if (isHistoricDowntown) {
      landscapeReview = "역사도심 높이 및 경관 검토";
    }

    if (isGangnamArea) {
      zoning = "일반상업지역";
      districtUnit = "지구단위계획구역";
      districtPlan = "강남권 지구단위계획";
      landscapeReview = "테헤란로 스카이라인 검토";
    }

    const roadWidth = totalGrossArea >= 100000 ? 20 : 12;

    const heightLimit =
      Number(maxFarLimit) >= 1500
        ? "170m"
        : Number(maxFarLimit) >= 1200
          ? "140m"
          : "90m";

    const openSpaceRequired = totalGrossArea >= 10000;

    return {
      fullAddress,
      zoning,
      districtUnit,
      specialDistrict,
      districtPlan,
      landscapeReview,
      roadWidth,
      heightLimit,
      sunlightCheck:
        zoningSummary.highestFloor >= 20
          ? "일조 및 스카이라인 검토 필요"
          : "일반 검토",
      openSpaceRequired,
    };
  }, [
    siteDong,
    totalGrossArea,
    maxFarLimit,
    zoningSummary.highestFloor,
  ]);

  const publicOpenSpaceAnalysis = useMemo(() => {
    const minimumRequired =
      totalGrossArea >= 100000
        ? Math.round(siteArea * 0.1)
        : totalGrossArea >= 30000
          ? Math.round(siteArea * 0.08)
          : Math.round(siteArea * 0.05);

    const shortage = Math.max(
      0,
      minimumRequired - Number(publicOpenSpaceArea || 0)
    );

    const incentiveEstimate = Math.min(
      200,
      Math.round(Number(publicOpenSpaceArea || 0) / 20)
    );

    return {
      minimumRequired,
      shortage,
      incentiveEstimate,
      status:
        shortage > 0 ? "부족" : "충족",
    };
  }, [siteArea, totalGrossArea, publicOpenSpaceArea]);

  const siteRiskAnalysis = useMemo(() => {
    const risks = [];

    if (
      siteSigungu.includes("중구") ||
      siteSigungu.includes("종로구")
    ) {
      risks.push({
        title: "역사도심 검토",
        description: "역사도심 높이 및 경관심의 가능성",
        level: "검토",
      });
    }

    if (zoningSummary.highestFloor >= 30) {
      risks.push({
        title: "초고층 검토",
        description: "소방 · 피난 · 구조 추가 검토 필요 가능성",
        level: "위험",
      });
    }

    if (siteAnalysis.roadWidth < 12) {
      risks.push({
        title: "접도 조건 검토",
        description: "전면도로 폭원 추가 검토 필요",
        level: "검토",
      });
    }

    if (siteAnalysis.specialDistrict !== "해당없음") {
      risks.push({
        title: "특별계획구역 적용",
        description: `${siteAnalysis.specialDistrict} 계획지침 검토 필요`,
        level: "검토",
      });
    }

    if (publicOpenSpaceAnalysis.shortage > 0) {
      risks.push({
        title: "공개공지 부족 가능성",
        description: `최소 ${publicOpenSpaceAnalysis.minimumRequired.toLocaleString()}㎡ 필요`,
        level: "위험",
      });
    }

    if (risks.length === 0) {
      risks.push({
        title: "대지 위험요소 없음",
        description: "현재 기준 주요 위험요소 없음",
        level: "양호",
      });
    }

    return risks;
  }, [
    siteSigungu,
    zoningSummary.highestFloor,
    siteAnalysis,
    publicOpenSpaceAnalysis,
  ]);

  const mixedUseConflictAnalysis = useMemo(() => {
    const conflicts = [];

    const hasSales = floorPrograms.some(
      (item) => item.use === "판매시설"
    );

    const hasHotel = floorPrograms.some(
      (item) => item.use === "숙박시설"
    );

    const hasOffice = floorPrograms.some(
      (item) => item.use === "업무시설"
    );

    const hasUndergroundSales = floorPrograms.some(
      (item) => item.use === "판매시설" && item.start < 0
    );

    if (hasSales && hasHotel) {
      conflicts.push({
        title: "판매시설 + 숙박시설 복합",
        description: "방화구획 및 피난동선 분리 검토 필요",
        status: "복합 검토",
      });
    }

    if (hasSales && hasOffice) {
      conflicts.push({
        title: "판매시설 + 업무시설 혼합",
        description: "승강기 Traffic 및 출입동선 분리 검토 필요",
        status: "동선 검토",
      });
    }

    if (hasUndergroundSales) {
      conflicts.push({
        title: "지하 판매시설 계획",
        description: "제연설비 및 피난안전 강화 가능성",
        status: "소방 검토",
      });
    }

    if (
      zoningSummary.highestFloor >= 25 &&
      zoningSummary.undergroundFloor >= 5
    ) {
      conflicts.push({
        title: "초고층 + 심층 지하",
        description: "구조 · 피난 · MEP 통합 검토 필요",
        status: "통합 검토",
      });
    }

    if (conflicts.length === 0) {
      conflicts.push({
        title: "복합용도 충돌 없음",
        description: "현재 기준 주요 복합계획 충돌요소 없음",
        status: "양호",
      });
    }

    return conflicts;
  }, [floorPrograms, zoningSummary]);

  const urbanPlanningReview = useMemo(() => {
    const reviews = [];

    if (
      siteSigungu.includes("중구") ||
      siteSigungu.includes("종로구")
    ) {
      reviews.push({
        title: "역사도심 경관심의",
        description: "역사도심 권역 경관 및 높이심의 가능성",
        status: "심의 예상",
      });
    }

    if (zoningSummary.highestFloor >= 30) {
      reviews.push({
        title: "고층 건축심의",
        description: "30층 이상 고층건축물 심의 가능성",
        status: "검토 필요",
      });
    }

    if (totalGrossArea >= 100000) {
      reviews.push({
        title: "교통영향평가",
        description: "대규모 개발에 따른 교통영향평가 가능성",
        status: "영향평가",
      });
    }

    if (siteAnalysis.specialDistrict !== "해당없음") {
      reviews.push({
        title: "특별계획구역 자문",
        description: `${siteAnalysis.specialDistrict} 계획지침 및 도시계획 검토`,
        status: "계획 검토",
      });
    }

    if (hotelRoomEstimate && hotelRoomEstimate >= 300) {
      reviews.push({
        title: "관광숙박시설 검토",
        description: "관광숙박시설 인허가 및 교통 검토 가능성",
        status: "인허가 검토",
      });
    }

    if (zoningSummary.highestFloor >= 50) {
      reviews.push({
        title: "초고층 사전재난영향성검토",
        description: "50층 이상 초고층 계획 시 재난영향성검토 가능성",
        status: "영향평가",
      });
    }

    if (totalGrossArea >= 200000) {
      reviews.push({
        title: "환경영향평가 검토",
        description: "대규모 복합개발 환경영향평가 가능성",
        status: "영향평가",
      });
    }

    if (siteAnalysis.roadWidth < 12) {
      reviews.push({
        title: "교통처리계획 검토",
        description: "협소 전면도로 기반 차량처리계획 검토 필요",
        status: "검토 필요",
      });
    }

    if (reviews.length === 0) {
      reviews.push({
        title: "일반 건축계획",
        description: "현재 기준 특별 심의사항 없음",
        status: "양호",
      });
    }

    return reviews;
  }, [
    siteSigungu,
    zoningSummary.highestFloor,
    totalGrossArea,
    siteAnalysis,
    hotelRoomEstimate,
  ]);

  const fireSafetyAnalysis = useMemo(() => {
    const checks = [];

    const salesArea = floorPrograms
      .filter((item) => item.use === "판매시설")
      .reduce((sum, item) => sum + Number(item.area || 0), 0);

    const hotelArea = floorPrograms
      .filter((item) => item.use === "숙박시설")
      .reduce((sum, item) => sum + Number(item.area || 0), 0);

    if (salesArea >= 10000) {
      checks.push({
        title: "판매시설 피난 검토",
        description: "대규모 판매시설 직통계단 및 피난거리 추가 검토 필요",
        level: "위험",
      });
    }

    if (zoningSummary.highestFloor >= 30) {
      checks.push({
        title: "특별피난계단 검토",
        description: "30층 이상 고층건축물 기준 특별피난계단 검토 필요",
        level: "위험",
      });
    }

    if (zoningSummary.undergroundFloor >= 5) {
      checks.push({
        title: "지하층 제연 검토",
        description: "지하층 심도 증가에 따른 제연설비 및 피난안전 검토 필요",
        level: "검토",
      });
    }

    if (hotelArea >= 20000) {
      checks.push({
        title: "숙박시설 방화구획 검토",
        description: "숙박시설 객실 및 복도 방화구획 검토 필요",
        level: "검토",
      });
    }

    if (passengerElevatorCount >= 6) {
      checks.push({
        title: "피난용 승강기 검토",
        description: "대규모 복합건축물 피난용 승강기 계획 검토 필요",
        level: "검토",
      });
    }

    if (checks.length === 0) {
      checks.push({
        title: "피난 안전 기본 충족",
        description: "현재 기준 주요 피난 위험요소 없음",
        level: "양호",
      });
    }

    return checks;
  }, [
    floorPrograms,
    zoningSummary,
    passengerElevatorCount,
  ]);

  const gisAnalysis = useMemo(() => {
    const isStationArea =
      siteDong.includes("을지로") ||
      siteDong.includes("충무로") ||
      siteDong.includes("종로");

    const walkScore =
      totalGrossArea >= 100000 ? 95 : totalGrossArea >= 50000 ? 88 : 76;

    const transitScore = isStationArea ? 98 : 82;

    const developmentScore =
      Number(maxFarLimit) >= 1400
        ? "최상"
        : Number(maxFarLimit) >= 1000
          ? "우수"
          : "보통";

    return {
      isStationArea,
      walkScore,
      transitScore,
      developmentScore,
      nearbyRoad:
        siteAnalysis.roadWidth >= 20
          ? "광로 및 대로 접근"
          : "중로 기반 접근",
      urbanContext:
        siteAnalysis.specialDistrict !== "해당없음"
          ? "특별계획구역 도시맥락 검토"
          : "일반 도시조직",
    };
  }, [siteDong, totalGrossArea, maxFarLimit, siteAnalysis]);

  const aiPlanningScore = useMemo(() => {
    let score = 70;

    if (Number(maxFarLimit) >= 1400) score += 10;
    if (gisAnalysis.transitScore >= 90) score += 8;
    if (publicOpenSpaceAnalysis.shortage === 0) score += 5;
    if (urbanPlanningReview.length >= 5) score -= 10;
    if (siteRiskAnalysis.some((item) => item.level === "위험")) score -= 8;

    return Math.max(0, Math.min(100, score));
  }, [
    maxFarLimit,
    gisAnalysis,
    publicOpenSpaceAnalysis,
    urbanPlanningReview,
    siteRiskAnalysis,
  ]);

  const aiProjectOpinion = useMemo(() => {
    if (aiPlanningScore >= 90) {
      return "도심 복합개발 관점에서 매우 우수한 사업지로 분석됩니다.";
    }

    if (aiPlanningScore >= 80) {
      return "입지 및 개발잠재력이 우수하며 사업 추진 가능성이 높습니다.";
    }

    if (aiPlanningScore >= 70) {
      return "기본 사업성은 양호하나 심의 및 계획조정 검토가 필요합니다.";
    }

    return "사업 리스크 및 도시계획 검토 항목이 다수 존재합니다.";
  }, [aiPlanningScore]);

  const strategyRecommendations = useMemo(() => {
    const strategies = [];

    if (publicOpenSpaceAnalysis.shortage > 0) {
      strategies.push({
        title: "공개공지 추가 확보 권장",
        description: `최소 ${publicOpenSpaceAnalysis.minimumRequired.toLocaleString()}㎡ 기준 충족 필요`,
        priority: "높음",
      });
    }

    if (zoningSummary.highestFloor >= 30) {
      strategies.push({
        title: "특별피난계단 사전 협의",
        description: "초고층 건축물 기준 피난 및 소방계획 조기 검토 권장",
        priority: "높음",
      });
    }

    if (
      siteSigungu.includes("중구") ||
      siteSigungu.includes("종로구")
    ) {
      strategies.push({
        title: "경관심의 사전 자문 권장",
        description: "역사도심 스카이라인 및 높이계획 사전 검토 필요",
        priority: "중간",
      });
    }

    if (mixedUseConflictAnalysis.length >= 2) {
      strategies.push({
        title: "복합용도 동선 분리 검토",
        description: "판매·숙박·업무시설 이용자 동선 및 승강기 분리 권장",
        priority: "중간",
      });
    }

    if (totalGrossArea >= 100000) {
      strategies.push({
        title: "교통영향평가 선행 검토",
        description: "대규모 개발사업 교통처리계획 사전 수립 권장",
        priority: "높음",
      });
    }

    if (strategies.length === 0) {
      strategies.push({
        title: "기본 사업 추진 가능",
        description: "현재 기준 특수 대응 전략 필요성 낮음",
        priority: "일반",
      });
    }

    return strategies;
  }, [
    publicOpenSpaceAnalysis,
    zoningSummary,
    siteSigungu,
    mixedUseConflictAnalysis,
    totalGrossArea,
  ]);

  const projectWarnings = useMemo(() => {
    const warnings = [];

    if (Number(buildingCoverage) > Number(buildingCoverageLimit)) {
      warnings.push({
        title: "건폐율 초과 검토 필요",
        description: `현재 건폐율 ${buildingCoverage}% / 허용 ${buildingCoverageLimit}%`,
        level: "위험",
      });
    }

    if (Number(floorAreaRatio) > Number(maxFarLimit)) {
      warnings.push({
        title: "용적률 초과 검토 필요",
        description: `현재 용적률 ${floorAreaRatio}% / 최대 ${maxFarLimit}%`,
        level: "위험",
      });
    }

    if (totalParking < 100) {
      warnings.push({
        title: "주차대수 부족 가능성",
        description: `예상 주차대수 ${totalParking}대`,
        level: "검토",
      });
    }

    if (passengerElevatorCount < 3 && totalGrossArea > 50000) {
      warnings.push({
        title: "승강기 Traffic 검토 필요",
        description: "대규모 연면적 대비 승강기 수 부족 가능성",
        level: "검토",
      });
    }

    if (warnings.length === 0) {
      warnings.push({
        title: "기본 계획 검토 완료",
        description: "현재 기준 주요 수치 이상 없음",
        level: "양호",
      });
    }

    return warnings;
  }, [
    buildingCoverage,
    buildingCoverageLimit,
    floorAreaRatio,
    maxFarLimit,
    totalParking,
    passengerElevatorCount,
    totalGrossArea,
  ]);

  const areaRatioByUse = useMemo(() => {
    const grouped = {};

    floorPrograms.forEach((item) => {
      if (!grouped[item.use]) {
        grouped[item.use] = 0;
      }

      grouped[item.use] += Number(item.area || 0);
    });

    return Object.entries(grouped).map(([use, area]) => ({
      use,
      area,
      ratio:
        totalGrossArea > 0
          ? ((area / totalGrossArea) * 100).toFixed(1)
          : 0,
    }));
  }, [floorPrograms, totalGrossArea]);

  const updateFloorProgram = (index, field, value) => {
    setFloorPrograms((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;

        const updated = {
          ...item,
          [field]:
            field === "start" ||
            field === "end" ||
            field === "floorArea" ||
            field === "parkingUnit"
              ? Number(value)
              : value,
        };

        const floorCount = Math.max(
          1,
          Number(updated.end) - Number(updated.start) + 1
        );

        updated.area = floorCount * Number(updated.floorArea || 0);

        return updated;
      })
    );
  };

  const addFloorProgram = () => {
    setFloorPrograms((prev) => [
      ...prev,
      {
        start: 1,
        end: 1,
        use: "업무시설",
        floorArea: 1000,
        area: 1000,
        parkingUnit: 100,
      },
    ]);
  };

  const deleteFloorProgram = (index) => {
    setFloorPrograms((prev) => prev.filter((_, idx) => idx !== index));
  };

  const deleteProjectSlot = (projectId) => {
    const updated = projectSlots.filter(
      (project) => project.id !== projectId
    );

    window.localStorage.setItem(
      PROJECT_LIST_KEY,
      JSON.stringify(updated)
    );

    setProjectSlots(updated);
  };


  const saveProjectSlot = () => {
    const project = {
      id: Date.now(),
      projectTitle,
      savedAt: new Date().toLocaleString(),
      data: {
        projectTitle,
        siteAddress,
        siteArea,
        buildingArea,
        buildingCoverageLimit,
        baseFarLimit,
        floorPrograms,
      },
    };

    const existing = JSON.parse(
      window.localStorage.getItem(PROJECT_LIST_KEY) || "[]"
    );

    const updated = [project, ...existing];

    window.localStorage.setItem(
      PROJECT_LIST_KEY,
      JSON.stringify(updated)
    );

    setProjectSlots(updated);
  };

  const loadProjectSlot = (project) => {
    const data = project.data;

    setProjectTitle(data.projectTitle);
    setSiteAddress(data.siteAddress);
    setSiteArea(data.siteArea);
    setBuildingArea(data.buildingArea);
    setBuildingCoverageLimit(data.buildingCoverageLimit);
    setBaseFarLimit(data.baseFarLimit);
    
    setFloorPrograms(data.floorPrograms);
  };

  const exportProjectToJson = () => {
    const data = {
      projectTitle,
      siteAddress,
      siteArea,
      buildingArea,
      buildingCoverageLimit,
      baseFarLimit,
      publicOpenSpaceArea,
      farIncentives,
      floorPrograms,
    };

    const blob = new Blob([
      JSON.stringify(data, null, 2)
    ], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${projectTitle || "project"}.json`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const importProjectFromJson = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);

        if (parsed.projectTitle) setProjectTitle(parsed.projectTitle);
        if (parsed.siteAddress) setSiteAddress(parsed.siteAddress);
        if (parsed.siteArea) setSiteArea(parsed.siteArea);
        if (parsed.buildingArea) setBuildingArea(parsed.buildingArea);
        if (parsed.buildingCoverageLimit) {
          setBuildingCoverageLimit(parsed.buildingCoverageLimit);
        }
        if (parsed.baseFarLimit) setBaseFarLimit(parsed.baseFarLimit);
        if (parsed.publicOpenSpaceArea) {
          setPublicOpenSpaceArea(parsed.publicOpenSpaceArea);
        }
        if (parsed.farIncentives) setFarIncentives(parsed.farIncentives);
        if (parsed.floorPrograms) setFloorPrograms(parsed.floorPrograms);
      } catch (error) {
        alert("JSON 파일을 불러올 수 없습니다.");
      }
    };

    reader.readAsText(file);
  };

  const addLawReference = () => {
    setLawReferences((prev) => [
      ...prev,
      {
        law: "",
        article: ""
      }
    ]);
  };

  const updateLawReference = (index, field, value) => {
    setLawReferences((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;

        return {
          ...item,
          [field]: value
        };
      })
    );
  };

  const deleteLawReference = (index) => {
    setLawReferences((prev) =>
      prev.filter((_, idx) => idx !== index)
    );
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="hidden lg:flex w-[280px] bg-slate-900 text-white flex-col p-5 sticky top-0 h-screen">
        <div>
          <div className="text-xs tracking-[0.3em] text-emerald-400 uppercase font-bold">
            Planning Engine
          </div>

          <div className="text-2xl font-black mt-3 leading-tight">
            건축기획검토
            <br />
            플랫폼 V.1
          </div>
        </div>

        <div className="mt-8 space-y-2">
          {[
            ["dashboard", "대시보드"],
            ["overview", "건축 개요"],
            ["program", "계획 용도"],
            ["zoning", "도시계획 분석"],
            ["fire", "피난 · 방화"],
            ["laws", "법규 검토"],
            ["report", "보고서 출력"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setActiveMenu(key);

                const section = document.getElementById(`section-${key}`);

                if (section) {
                  section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }
              }}
              className={`w-full text-left px-4 py-3 rounded-2xl transition font-semibold ${
                activeMenu === key
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-auto border-t border-slate-700 pt-5">
          <div className="text-xs text-slate-400 mb-2">
            최근 프로젝트
          </div>

          <div className="bg-slate-800 rounded-2xl p-4">
            <div className="font-semibold text-sm">
              세운지구 복합개발
            </div>

            <div className="text-xs text-slate-400 mt-2">
              마지막 저장 : 방금 전
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 p-3 md:p-6 overflow-x-hidden">
      <style>{`
        @media print {
          .print-hidden {
            display:none !important;
          }

          body {
            background:white;
          }

          .shadow-sm {
            box-shadow:none !important;
          }

          .rounded-3xl,
          .rounded-2xl,
          .rounded-xl {
            border-radius:12px !important;
          }

          .bg-slate-50,
          .bg-emerald-50 {
            background:white !important;
          }

          .break-inside-avoid {
            break-inside: avoid;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl px-5 py-4 shadow-sm flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 print-hidden sticky top-3 z-20">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase text-emerald-700 font-bold">
              AI ARCHITECTURE REVIEW SYSTEM
            </div>

            <div className="text-2xl font-black text-slate-900 mt-2">
              건축기획검토 플랫폼 V.1
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <input
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="프로젝트 검색"
              className="border rounded-2xl px-4 py-3 min-w-[220px]"
            />

            <button
              onClick={saveProjectSlot}
              className="bg-slate-900 text-white px-5 py-3 rounded-2xl font-semibold"
            >
              프로젝트 저장
            </button>

            <button
              onClick={printReport}
              className="bg-emerald-600 text-white px-5 py-3 rounded-2xl font-semibold"
            >
              PDF 보고서 출력
            </button>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl px-5 py-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase text-emerald-700 font-bold">
              Architectural Planning Platform
            </div>

            <div className="text-2xl md:text-3xl font-black text-slate-900 mt-2">
              건축기획검토 플랫폼 V.1
            </div>

            <div className="text-sm text-slate-500 mt-1">
              AI 기반 건축기획 자동검토 시스템
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
            <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
              AUTO REVIEW ENGINE
            </div>

            <div className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-medium">
              VERSION 1.0
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-slate-700 text-white rounded-3xl p-6 md:p-10 shadow-sm break-inside-avoid">
          <div className="text-sm tracking-[0.3em] uppercase text-slate-300">
            Architectural Planning Report
          </div>

          <div className="text-3xl md:text-5xl font-black mt-6 leading-tight">
            {projectTitle}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div>
              <div className="text-xs text-slate-400 mb-2">대지위치</div>
              <div className="text-lg font-semibold">
                {siteAddress}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 mb-2">연면적</div>
              <div className="text-lg font-semibold">
                {totalGrossArea.toLocaleString()}㎡
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 mb-2">최대 용적률</div>
              <div className="text-lg font-semibold">
                {maxFarLimit}%
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-600 text-sm text-slate-300 flex items-center justify-between">
            <div>AI 건축기획 자동검토 보고서</div>
            <div>{new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <SectionCard
          title="플랫폼 안내"
          subtitle="현재 버전 및 데모 프로젝트 구성"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-sm text-slate-500 mb-2">
                현재 버전
              </div>

              <div className="text-3xl font-black text-slate-900">
                V1.0
              </div>

              <div className="text-xs text-slate-500 mt-2">
                MVP Deploy Version
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-sm text-slate-500 mb-2">
                기본 로딩 프로젝트
              </div>

              <div className="text-xl font-bold text-slate-900 leading-snug">
                세운지구 복합개발 DEMO
              </div>

              <div className="text-xs text-slate-500 mt-2">
                자동 샘플 데이터 포함
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-emerald-50 border-emerald-200">
              <div className="text-sm text-slate-500 mb-2">
                플랫폼 상태
              </div>

              <div className="text-2xl font-black text-emerald-700">
                DEPLOY READY
              </div>

              <div className="text-xs text-slate-500 mt-2">
                배포 가능 상태
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="보고서 목차"
          subtitle="자동 생성된 프로젝트 분석 항목"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {[
              "건축 개요",
              "계획용도 + 주차계획",
              "층별 스택 다이어그램",
              "층별 전용면적 및 효율 검토",
              "사업성 · 개발 잠재력 분석",
              "대지 및 도시계획 분석",
              "심의 대응 전략 자동 생성",
              "프로젝트 자동 체크",
              "공개공지 자동 산정",
              "대지 조건 위험 분석",
              "복합용도 충돌 분석",
              "도시계획 · 심의 자동 분석",
              "피난 · 방화 자동 검토",
              "용도별 자동 법규 검토",
            ].map((item, index) => (
              <div
                key={`toc-${index}`}
                className="flex items-center justify-between border rounded-xl px-4 py-3 bg-slate-50"
              >
                <div className="font-medium text-slate-700">
                  {String(index + 1).padStart(2, "0")}. {item}
                </div>

                <div className="text-xs text-slate-400">
                  AUTO
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="프로젝트 자동 요약"
          subtitle="AI 기반 핵심 기획 요약"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-sm font-semibold text-slate-700 mb-3">
                프로젝트 핵심
              </div>

              <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
                <div>• {siteAnalysis.zoning} 기반 복합개발 프로젝트</div>
                <div>• 최고 {zoningSummary.highestFloor}층 규모 계획</div>
                <div>• 총 연면적 {totalGrossArea.toLocaleString()}㎡ 개발</div>
                <div>• 주요 용도 : {zoningSummary.dominantUse}</div>
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-emerald-50 border-emerald-200">
              <div className="text-sm font-semibold text-emerald-800 mb-3">
                AI 종합 의견
              </div>

              <div className="space-y-2 text-sm text-emerald-900 leading-relaxed">
                <div>• 예상 심의 난이도 : {urbanPlanningReview.length >= 4 ? "상" : urbanPlanningReview.length >= 2 ? "중" : "하"}</div>
                <div>• 개발 잠재력 : {Number(maxFarLimit) >= 1400 ? "매우 높음" : Number(maxFarLimit) >= 1000 ? "높음" : "보통"}</div>
                <div>• 주요 대응전략 {strategyRecommendations.length}건 자동 도출</div>
                <div>• 예상 추가 인센티브 +{totalFarBonus}% 검토 가능</div>
              </div>
            </div>
          </div>
        </SectionCard>
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-sm text-slate-500">
              건축 기획 검토 보고서
            </div>

            <div className="text-xs text-emerald-700 mt-2 font-semibold">
              자동 저장됨 · {lastSavedAt || "초기 상태"}
            </div>

            <div className="text-3xl font-bold mt-2">
              {projectTitle}
            </div>
          </div>

          <div className="flex items-center gap-3 print-hidden">
            
            <label className="bg-white border border-slate-300 px-4 py-3 rounded-2xl font-semibold cursor-pointer">
              JSON 불러오기

              <input
                type="file"
                accept="application/json"
                onChange={importProjectFromJson}
                className="hidden"
              />
            </label>

            <button
              onClick={exportProjectToJson}
              className="bg-slate-800 text-white px-5 py-3 rounded-2xl font-semibold"
            >
              JSON 저장
            </button>

            <button
              onClick={printReport}
              className="bg-emerald-600 text-white px-5 py-3 rounded-2xl font-semibold"
            >
              PDF 저장 / 출력
            </button>
          </div>
        </div>

        <div id="section-overview">
        <SectionCard title="건축 개요">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">전체 연면적</div>
              <div className="text-3xl font-bold mt-2">
                {totalGrossArea.toLocaleString()}㎡
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">건폐율</div>
              <div className="text-3xl font-bold mt-2">
                {buildingCoverage}%
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">용적률</div>
              <div className="text-3xl font-bold mt-2">
                {floorAreaRatio}%
              </div>

              <div className="text-xs text-emerald-700 mt-2 font-semibold">
                최대 {maxFarLimit}% 가능
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200">
              <div className="text-sm text-slate-500">예상 주차</div>
              <div className="text-3xl font-bold mt-2 text-emerald-700">
                {totalParking}대
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-5 print-hidden">
            <a
              href={getEumLink(siteSido, siteSigungu, siteDong, siteJibun)}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-slate-300 px-4 py-3 rounded-2xl font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              토지이음
            </a>

            <a
              href={getLawCenterLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-slate-300 px-4 py-3 rounded-2xl font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              국가법령정보센터
            </a>

            <a
              href={getSeoulLawLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-slate-300 px-4 py-3 rounded-2xl font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              서울시 자치법규
            </a>

            <a
              href={getSewoonPlanLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-slate-300 px-4 py-3 rounded-2xl font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              세운재정비촉진계획
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <div>
              <div className="text-sm text-slate-500 mb-2">프로젝트명</div>
              <input
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="w-full border rounded-2xl px-4 py-3"
              />
            </div>

            <div>
              <div className="text-sm text-slate-500 mb-2">대지위치</div>
              <input
                value={siteAddress}
                readOnly
                className="w-full border rounded-2xl px-4 py-3 bg-slate-100 text-slate-600 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div>
              <div className="text-sm text-slate-500 mb-2">시 / 도</div>
              <select
                value={siteSido}
                onChange={(e) => {
                  const newSido = e.target.value;

                  setSiteSido(newSido);

                  const firstSigungu =
                    Object.keys(ADDRESS_DATA[newSido] || {})[0] || "";

                  setSiteSigungu(firstSigungu);

                  const firstDong =
                    ADDRESS_DATA[newSido]?.[firstSigungu]?.[0] || "";

                  setSiteDong(firstDong);
                }}
                className="w-full border rounded-2xl px-4 py-3 bg-white"
              >
                {SIDO_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-sm text-slate-500 mb-2">시 / 군 / 구</div>
              <select
                value={siteSigungu}
                onChange={(e) => {
                  const newSigungu = e.target.value;

                  setSiteSigungu(newSigungu);

                  const firstDong =
                    ADDRESS_DATA[siteSido]?.[newSigungu]?.[0] || "";

                  setSiteDong(firstDong);
                }}
                className="w-full border rounded-2xl px-4 py-3 bg-white"
              >
                {currentSigunguOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-sm text-slate-500 mb-2">동</div>
              <select
                value={siteDong}
                onChange={(e) => setSiteDong(e.target.value)}
                className="w-full border rounded-2xl px-4 py-3 bg-white"
              >
                {currentDongOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-sm text-slate-500 mb-2">번지</div>
              <input
                value={siteJibun}
                onChange={(e) => setSiteJibun(e.target.value)}
                placeholder="190-1"
                className="w-full border rounded-2xl px-4 py-3"
              />
            </div>
          </div>
        </SectionCard>

        </div>

        <div id="section-program">
        <SectionCard title="계획용도 + 주차계획">
          <div className="print-hidden flex justify-between items-center mb-5">
            <button
              onClick={addFloorProgram}
              className="bg-black text-white px-4 py-2 rounded-xl"
            >
              용도 추가
            </button>
          </div>

          <div className="space-y-4">
            {sortedFloorPrograms.map((item) => {
              const floorCount = Math.max(
                1,
                Number(item.end) - Number(item.start) + 1
              );

              const parkingUnit = Number(item.parkingUnit || 0);

              const estimatedParking =
                item.use === "지하주차장"
                  ? 0
                  : parkingUnit > 0
                    ? Math.round(item.area / parkingUnit)
                    : 0;

              return (
                <div
                  key={`floor-${item.originalIndex}-${item.use}`}
                  className="border rounded-2xl p-5 bg-slate-50 break-inside-avoid"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3 mb-4 items-end">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">시작층</div>
                      <input
                        type="number"
                        value={item.start}
                        onChange={(e) =>
                          updateFloorProgram(item.originalIndex, "start", e.target.value)
                        }
                        className="border rounded-xl px-3 py-3 w-full"
                      />
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">종료층</div>
                      <input
                        type="number"
                        value={item.end}
                        onChange={(e) =>
                          updateFloorProgram(item.originalIndex, "end", e.target.value)
                        }
                        className="border rounded-xl px-3 py-3 w-full"
                      />
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">계획 용도</div>
                      <select
                        value={item.use}
                        onChange={(e) =>
                          updateFloorProgram(item.originalIndex, "use", e.target.value)
                        }
                        className="border rounded-xl px-3 py-3 w-full"
                      >
                        {USE_OPTIONS.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">기준층면적 (㎡)</div>
                      <input
                        type="number"
                        value={item.floorArea}
                        onChange={(e) =>
                          updateFloorProgram(item.originalIndex, "floorArea", e.target.value)
                        }
                        className="border rounded-xl px-3 py-3 w-full"
                      />
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">층수</div>
                      <div className="flex items-center px-3 font-semibold text-slate-700 h-[48px] bg-white border rounded-xl">
                        {floorCount}개층
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">총 연면적</div>
                      <div className="flex items-center px-2 font-semibold text-slate-700 h-[48px]">
                        {item.area.toLocaleString()}㎡
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-slate-500 mb-1">주차기준 (㎡/대)</div>
                      <input
                        type="number"
                        value={item.parkingUnit || ""}
                        onChange={(e) =>
                          updateFloorProgram(item.originalIndex, "parkingUnit", e.target.value)
                        }
                        placeholder="예: 150"
                        className="border rounded-xl px-3 py-3 w-full"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        onClick={() => deleteFloorProgram(item.originalIndex)}
                        className="print-hidden border rounded-xl px-4 py-3 bg-red-50 text-red-600 w-full font-semibold hover:bg-red-100"
                      >
                        삭제
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white border rounded-xl p-3 shadow-sm">
                      <div className="text-xs text-slate-500 mb-2">층 범위</div>
                      <div className="font-semibold">
                        {getFloorLabel(item.start)} ~ {getFloorLabel(item.end)}
                      </div>
                    </div>

                    <div className="bg-white border rounded-2xl p-4 shadow-sm">
                      <div className="text-xs text-slate-500 mb-2">주차 산정 입력 기준</div>
                      <div className="font-semibold text-emerald-700">
                        {item.use === "지하주차장"
                          ? "주차산정 제외"
                          : `시설면적 ${parkingUnit || "미입력"}㎡당 1대`}
                      </div>
                    </div>

                    <div className="bg-white border rounded-2xl p-4 shadow-sm">
                      <div className="text-xs text-slate-500 mb-2">예상 주차대수</div>
                      <div className="font-bold text-xl text-emerald-700">
                        {item.use === "지하주차장"
                          ? "제외"
                          : `${estimatedParking}대`}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="border rounded-2xl p-4 bg-slate-50">
              <div className="text-lg font-semibold mb-4">용도별 면적 비율</div>

              <div className="space-y-2">
                {areaRatioByUse.map((item) => (
                  <div
                    key={item.use}
                    className="bg-white border rounded-xl p-3 shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold">{item.use}</div>

                      <div className="font-semibold text-emerald-700 text-sm">
                        {item.ratio}%
                      </div>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-emerald-600 h-2 rounded-full"
                        style={{ width: `${item.ratio}%` }}
                      />
                    </div>

                    <div className="text-xs text-slate-500 mt-1">
                      {Number(item.area).toLocaleString()}㎡
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border rounded-2xl p-4 bg-slate-50">
              <div className="text-lg font-semibold mb-4">용도별 주차 요약</div>

              <div className="space-y-3">
                {Object.entries(parkingSummaryByUse).map(([use, data]) => (
                  <div
                    key={use}
                    className="bg-white border rounded-2xl p-4 flex items-center justify-between shadow-sm"
                  >
                    <div>
                      <div className="font-semibold">{use}</div>

                      <div className="text-sm text-slate-500 mt-1">
                        총 연면적 {data.area.toLocaleString()}㎡
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-slate-500">예상 주차</div>

                      <div className="text-2xl font-bold text-emerald-700 mt-1">
                        {data.parking}대
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="층별 스택 다이어그램"
          subtitle="층별 프로그램 구성 및 수직 조닝 검토"
        >
          <div className="flex flex-col gap-3">
            {stackDiagramData.map((item, index) => {
              const colorMap = {
                판매시설: "bg-blue-500",
                업무시설: "bg-emerald-500",
                숙박시설: "bg-purple-500",
                근린생활시설: "bg-orange-500",
                지하주차장: "bg-slate-500",
              };

              return (
                <div
                  key={`stack-${index}-${item.use}`}
                  className="flex items-stretch rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
                >
                  <div
                    className={`${colorMap[item.use] || "bg-slate-400"} w-4`}
                  />

                  <div className="bg-white flex-1 px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="w-full md:min-w-[120px]">
                        <div className="text-xs text-slate-500 mb-1">층 범위</div>
                        <div className="font-bold text-slate-900">{item.label}</div>
                      </div>

                      <div>
                        <div className="text-xs text-slate-500 mb-1">계획 용도</div>
                        <div className="font-semibold text-slate-800">{item.use}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <div className="text-xs text-slate-500 mb-1">층수</div>
                        <div className="font-semibold">
                          {Math.max(1, item.end - item.start + 1)}개층
                        </div>
                      </div>

                      <div>
                        <div className="text-xs text-slate-500 mb-1">연면적</div>
                        <div className="font-semibold">
                          {Number(item.area).toLocaleString()}㎡
                        </div>
                      </div>

                      <div>
                        <div className="text-xs text-slate-500 mb-1">기준층면적</div>
                        <div className="font-semibold">
                          {Number(item.floorArea).toLocaleString()}㎡
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="층별 전용면적 및 효율 검토"
          subtitle="용도별 전용률 · 코어율 · 임대가능면적 자동 검토"
        >
          <div className="space-y-4">
            {rentableAreaByUse.map((item, index) => (
              <div
                key={`rentable-${index}-${item.use}`}
                className="border rounded-2xl p-5 bg-slate-50"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <div className="text-sm text-slate-500 mb-1">계획 용도</div>
                    <div className="text-xl font-bold text-slate-900">{item.use}</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                    <div className="bg-white border rounded-xl p-3">
                      <div className="text-xs text-slate-500 mb-1">전용률</div>
                      <div className="font-bold text-emerald-700">
                        {item.exclusiveRate}%
                      </div>
                    </div>

                    <div className="bg-white border rounded-xl p-3">
                      <div className="text-xs text-slate-500 mb-1">코어율</div>
                      <div className="font-bold text-slate-800">
                        {item.coreRate}%
                      </div>
                    </div>

                    <div className="bg-white border rounded-xl p-3">
                      <div className="text-xs text-slate-500 mb-1">공용률</div>
                      <div className="font-bold text-slate-800">
                        {item.commonRate}%
                      </div>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                      <div className="text-xs text-slate-500 mb-1">임대가능면적</div>
                      <div className="font-bold text-emerald-700">
                        {item.rentableArea.toLocaleString()}㎡
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <div className="bg-slate-50 rounded-2xl p-5 border">
              <div className="text-sm text-slate-500 mb-2">호텔 객실수 예상</div>
              <div className="text-3xl font-bold text-slate-900">
                {hotelRoomEstimate ? `${hotelRoomEstimate}실` : "-"}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                객실당 약 45㎡ 기준 단순 검토
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border">
              <div className="text-sm text-slate-500 mb-2">오피스 기준층 효율</div>
              <div className="text-3xl font-bold text-emerald-700">
                {officeEfficiency ? `${officeEfficiency}%` : "-"}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                전용률 기준 예상 효율
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="사업성 · 개발 잠재력 분석"
          subtitle="연면적 · 복합도 · 인센티브 기반 개발 잠재력 자동 분석"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div className="text-sm text-slate-500 mb-2">
                개발 잠재력
              </div>

              <div className="text-3xl font-bold text-emerald-700">
                {Number(maxFarLimit) >= 1400 ? "매우 높음" : Number(maxFarLimit) >= 1000 ? "높음" : "보통"}
              </div>

              <div className="text-xs text-slate-500 mt-2">
                최대 용적률 기준 자동 분석
              </div>
            </div>

            <div className="bg-slate-50 border rounded-2xl p-5">
              <div className="text-sm text-slate-500 mb-2">
                복합개발 수준
              </div>

              <div className="text-3xl font-bold text-slate-900">
                {new Set(floorPrograms.map((item) => item.use)).size}개 용도
              </div>

              <div className="text-xs text-slate-500 mt-2">
                계획 프로그램 기준
              </div>
            </div>

            <div className="bg-slate-50 border rounded-2xl p-5">
              <div className="text-sm text-slate-500 mb-2">
                예상 인센티브
              </div>

              <div className="text-3xl font-bold text-slate-900">
                +{totalFarBonus}%
              </div>

              <div className="text-xs text-slate-500 mt-2">
                공개공지 및 복합개발 기준
              </div>
            </div>

            <div className="bg-slate-50 border rounded-2xl p-5">
              <div className="text-sm text-slate-500 mb-2">
                예상 심의 난이도
              </div>

              <div className="text-3xl font-bold text-slate-900">
                {urbanPlanningReview.length >= 4 ? "상" : urbanPlanningReview.length >= 2 ? "중" : "하"}
              </div>

              <div className="text-xs text-slate-500 mt-2">
                도시계획 · 소방 · 경관 기준
              </div>
            </div>
          </div>

          <div className="mt-5 border rounded-2xl bg-white p-5">
            <div className="text-sm font-semibold text-slate-700 mb-3">
              자동 사업성 코멘트
            </div>

            <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
              <div>
                • {siteAnalysis.zoning} 기반 복합개발 가능성 검토
              </div>

              <div>
                • 최고 {zoningSummary.highestFloor}층 / 연면적 {totalGrossArea.toLocaleString()}㎡ 규모 계획
              </div>

              <div>
                • {siteAnalysis.districtUnit} 및 {siteAnalysis.specialDistrict} 계획지침 확인 필요
              </div>

              <div>
                • 예상 최대 적용 용적률 {maxFarLimit}% 기준 개발 검토 가능
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="프로젝트 조닝 요약"
          subtitle="건축 규모 및 수직 프로그램 구성 요약"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-2xl p-5 border">
              <div className="text-sm text-slate-500 mb-2">
                최고 층수
              </div>

              <div className="text-4xl font-bold text-slate-900">
                {zoningSummary.highestFloor}F
              </div>

              <div className="text-xs text-slate-500 mt-2">
                지상 최고층 기준
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border">
              <div className="text-sm text-slate-500 mb-2">
                지하 층수
              </div>

              <div className="text-4xl font-bold text-slate-900">
                B{zoningSummary.undergroundFloor}
              </div>

              <div className="text-xs text-slate-500 mt-2">
                최저 지하층 기준
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200">
              <div className="text-sm text-slate-500 mb-2">
                주요 계획 용도
              </div>

              <div className="text-3xl font-bold text-emerald-700">
                {zoningSummary.dominantUse || "-"}
              </div>

              <div className="text-xs text-slate-500 mt-2">
                연면적 기준 최대 비율 용도
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="AI 사업성 · 개발성 분석"
          subtitle="AI 기반 개발 잠재력 · 심의 난이도 · 사업 추진성 자동 분석"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-3xl p-6">
              <div className="text-sm text-emerald-100 mb-2">
                AI Planning Score
              </div>

              <div className="text-6xl font-black">
                {aiPlanningScore}
              </div>

              <div className="text-sm mt-3 text-emerald-100">
                100점 기준 자동 평가
              </div>
            </div>

            <div className="bg-white border rounded-3xl p-6">
              <div className="text-sm text-slate-500 mb-2">
                예상 사업 추진성
              </div>

              <div className="text-3xl font-black text-slate-900 leading-tight">
                {aiPlanningScore >= 85 ? "매우 우수" : aiPlanningScore >= 75 ? "우수" : aiPlanningScore >= 65 ? "보통" : "주의"}
              </div>

              <div className="text-sm text-slate-500 mt-4 leading-relaxed">
                용도지역 · 역세권 · 규모 · 공개공지 · 심의 위험도 기반 자동 분석
              </div>
            </div>

            <div className="bg-white border rounded-3xl p-6">
              <div className="text-sm text-slate-500 mb-2">
                AI 종합 의견
              </div>

              <div className="text-base leading-relaxed font-semibold text-slate-800 mt-3">
                {aiProjectOpinion}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                개발 잠재력
              </div>

              <div className="text-2xl font-bold text-emerald-700">
                {gisAnalysis.developmentScore}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                심의 리스크
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {urbanPlanningReview.length >= 5 ? "높음" : urbanPlanningReview.length >= 3 ? "중간" : "낮음"}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                도시 적합성
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {gisAnalysis.transitScore >= 90 ? "우수" : "일반"}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                AI 추천 전략
              </div>

              <div className="text-sm font-semibold text-slate-800 leading-relaxed">
                {strategyRecommendations[0]?.title}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="GIS · 입지 분석"
          subtitle="역세권 · 도로 · 도시맥락 · 개발잠재력 자동 분석"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden min-h-[220px]">
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-6 h-full">
                  {Array.from({ length: 36 }).map((_, idx) => (
                    <div key={`grid-${idx}`} className="border border-white/20" />
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <div className="text-sm text-slate-300 mb-2">
                  도시 입지 분석
                </div>

                <div className="text-3xl font-black leading-tight">
                  {gisAnalysis.developmentScore}
                </div>

                <div className="mt-6 space-y-2 text-sm text-slate-200">
                  <div>• {gisAnalysis.nearbyRoad}</div>
                  <div>• {gisAnalysis.urbanContext}</div>
                  <div>
                    • {gisAnalysis.isStationArea ? "역세권 개발 가능성 높음" : "일반 입지 검토"}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-3xl p-6">
              <div className="text-sm text-slate-500 mb-2">
                보행 접근성
              </div>

              <div className="text-5xl font-black text-slate-900">
                {gisAnalysis.walkScore}
              </div>

              <div className="mt-4 w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-emerald-600 h-3 rounded-full"
                  style={{ width: `${gisAnalysis.walkScore}%` }}
                />
              </div>

              <div className="text-xs text-slate-500 mt-3">
                상업 · 업무 · 보행 네트워크 기반 자동 분석
              </div>
            </div>

            <div className="bg-white border rounded-3xl p-6">
              <div className="text-sm text-slate-500 mb-2">
                대중교통 접근성
              </div>

              <div className="text-5xl font-black text-slate-900">
                {gisAnalysis.transitScore}
              </div>

              <div className="mt-4 w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${gisAnalysis.transitScore}%` }}
                />
              </div>

              <div className="text-xs text-slate-500 mt-3">
                지하철 · 간선도로 · 도심 접근성 기준
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                도시조직
              </div>

              <div className="font-bold text-slate-900 leading-snug">
                {gisAnalysis.urbanContext}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                역세권 여부
              </div>

              <div className="font-bold text-slate-900 leading-snug">
                {gisAnalysis.isStationArea ? "역세권" : "일반권역"}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-slate-50">
              <div className="text-xs text-slate-500 mb-2">
                도로 접근
              </div>

              <div className="font-bold text-slate-900 leading-snug">
                {gisAnalysis.nearbyRoad}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-emerald-50 border-emerald-200">
              <div className="text-xs text-slate-500 mb-2">
                개발 잠재성
              </div>

              <div className="font-bold text-emerald-700 text-xl">
                {gisAnalysis.developmentScore}
              </div>
            </div>
          </div>
        </SectionCard>

        </div>

        <div id="section-zoning">
        <SectionCard
          title="대지 및 도시계획 분석"
          subtitle="용도지역 · 특별계획구역 · 높이 · 접도 자동 검토"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                용도지역
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {siteAnalysis.zoning}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                지구단위 / 재정비계획
              </div>

              <div className="text-xl font-bold text-slate-900 leading-snug">
                {siteAnalysis.districtUnit}
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5">
              <div className="text-sm text-slate-500 mb-2">
                특별계획구역
              </div>

              <div className="text-xl font-bold text-emerald-700 leading-snug">
                {siteAnalysis.specialDistrict}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                전면도로 폭원
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {siteAnalysis.roadWidth}m
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                높이 검토
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {siteAnalysis.heightLimit}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                공개공지 필요 여부
              </div>

              <div className="text-2xl font-bold text-slate-900">
                {siteAnalysis.openSpaceRequired ? "필요" : "검토"}
              </div>
            </div>
          </div>

          <div className="mt-4 bg-white border rounded-2xl p-5">
            <div className="text-sm font-semibold text-slate-700 mb-2">
              추가 검토 사항
            </div>

            <div className="text-sm text-slate-600 leading-relaxed">
              • {siteAnalysis.sunlightCheck}
              <br />
              • 대지 접도 및 차량 진출입 동선 검토 필요
              <br />
              • 토지이음 및 지구단위계획 추가 확인 권장
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="심의 대응 전략 자동 생성"
          subtitle="도시계획 · 피난 · 공개공지 · 복합용도 대응 전략 제안"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {strategyRecommendations.map((item, index) => {
              const priorityColor = {
                높음: "border-red-200 bg-red-50",
                중간: "border-orange-200 bg-orange-50",
                일반: "border-emerald-200 bg-emerald-50",
              };

              const badgeColor = {
                높음: "border-red-200 bg-red-100 text-red-700",
                중간: "border-orange-200 bg-orange-100 text-orange-700",
                일반: "border-emerald-200 bg-emerald-100 text-emerald-700",
              };

              return (
                <div
                  key={`strategy-${index}`}
                  className={`border rounded-2xl p-5 ${priorityColor[item.priority]}`}
                >
                  <div className="flex items-center justify-between mb-3 gap-3">
                    <div className="font-bold text-slate-900">
                      {item.title}
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${badgeColor[item.priority]}`}
                    >
                      {item.priority}
                    </div>
                  </div>

                  <div className="text-sm text-slate-700 leading-relaxed">
                    {item.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="프로젝트 자동 체크"
          subtitle="건폐율 · 용적률 · 주차 · 승강기 자동 검토"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projectWarnings.map((warning, index) => {
              const colorMap = {
                위험: {
                  badge: "border-red-200 bg-red-100 text-red-700",
                  card: "border-red-200 bg-red-50",
                  title: "text-red-800",
                },
                검토: {
                  badge: "border-orange-200 bg-orange-100 text-orange-700",
                  card: "border-orange-200 bg-orange-50",
                  title: "text-orange-800",
                },
                양호: {
                  badge: "border-emerald-200 bg-emerald-100 text-emerald-700",
                  card: "border-emerald-200 bg-emerald-50",
                  title: "text-emerald-800",
                },
              };

              return (
                <div
                  key={`warning-${index}`}
                  className={`border rounded-2xl p-5 shadow-sm ${colorMap[warning.level]?.card}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-bold text-slate-900">
                      {warning.title}
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${colorMap[warning.level]?.badge}`}
                    >
                      {warning.level}
                    </div>
                  </div>

                  <div className="text-sm text-slate-600 leading-relaxed">
                    {warning.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="공개공지 자동 산정"
          subtitle="연면적 및 대지규모 기준 공개공지 자동 검토"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                최소 필요 공개공지
              </div>

              <div className="text-3xl font-bold text-slate-900">
                {publicOpenSpaceAnalysis.minimumRequired.toLocaleString()}㎡
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                현재 입력 면적
              </div>

              <div className="text-3xl font-bold text-slate-900">
                {Number(publicOpenSpaceArea).toLocaleString()}㎡
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5">
              <div className="text-sm text-slate-500 mb-2">
                예상 인센티브
              </div>

              <div className="text-3xl font-bold text-emerald-700">
                +{publicOpenSpaceAnalysis.incentiveEstimate}%
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border p-5">
              <div className="text-sm text-slate-500 mb-2">
                검토 상태
              </div>

              <div className={`text-3xl font-bold ${publicOpenSpaceAnalysis.status === "부족" ? "text-red-600" : "text-emerald-700"}`}>
                {publicOpenSpaceAnalysis.status}
              </div>
            </div>
          </div>

          {publicOpenSpaceAnalysis.shortage > 0 && (
            <div className="mt-4 border border-red-200 bg-red-50 rounded-2xl p-5">
              <div className="font-semibold text-red-700 mb-2">
                공개공지 추가 확보 필요
              </div>

              <div className="text-sm text-red-600">
                약 {publicOpenSpaceAnalysis.shortage.toLocaleString()}㎡ 부족
              </div>
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="대지 조건 위험 분석"
          subtitle="역사도심 · 특별계획구역 · 높이 · 접도 자동 분석"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {siteRiskAnalysis.map((risk, index) => {
              const colorMap = {
                위험: {
                  badge: "border-red-200 bg-red-100 text-red-700",
                  card: "border-red-200 bg-red-50",
                },
                검토: {
                  badge: "border-orange-200 bg-orange-100 text-orange-700",
                  card: "border-orange-200 bg-orange-50",
                },
                양호: {
                  badge: "border-emerald-200 bg-emerald-100 text-emerald-700",
                  card: "border-emerald-200 bg-emerald-50",
                },
              };

              return (
                <div
                  key={`site-risk-${index}`}
                  className={`border rounded-2xl p-5 ${colorMap[risk.level]?.card}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-bold text-slate-900">
                      {risk.title}
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${colorMap[risk.level]?.badge}`}
                    >
                      {risk.level}
                    </div>
                  </div>

                  <div className="text-sm text-slate-600 leading-relaxed">
                    {risk.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="공개공지 + 용적률 인센티브">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">
                공개공지 면적
              </div>

              <input
                type="number"
                value={publicOpenSpaceArea}
                onChange={(e) => setPublicOpenSpaceArea(Number(e.target.value))}
                className="w-full border rounded-xl px-3 py-3 mt-3 bg-white"
              />

              <div className="text-xs text-slate-500 mt-2">
                공공공지 / 공개공지 / 보행통로 포함 가능
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">
                기준 용적률
              </div>

              <div className="text-3xl font-bold mt-3">
                {baseFarLimit}%
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200">
              <div className="text-sm text-slate-500">
                최대 적용 용적률
              </div>

              <div className="text-3xl font-bold mt-3 text-emerald-700">
                {maxFarLimit}%
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {autoFarIncentives.map((item, index) => (
              <div
                key={`incentive-${index}-${item.name}`}
                className="border rounded-2xl p-4 bg-slate-50 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold">
                    {item.name}
                  </div>

                  <a
                    href={getLawLink(item.law, item.article)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-emerald-700 hover:underline mt-1 inline-block"
                  >
                    {item.law} {item.article}
                  </a>

                  <div className="text-xs text-slate-500 mt-1">
                    {item.description}
                  </div>
                </div>

                <div className="text-xl font-bold text-emerald-700">
                  + {item.bonus}%
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="복합용도 충돌 분석"
          subtitle="용도 혼합에 따른 방화 · 동선 · 구조 자동 분석"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mixedUseConflictAnalysis.map((item, index) => {
              const statusColor = {
                "복합 검토": "border-red-200 bg-red-50 text-red-700",
                "동선 검토": "border-orange-200 bg-orange-50 text-orange-700",
                "소방 검토": "border-purple-200 bg-purple-50 text-purple-700",
                "통합 검토": "border-blue-200 bg-blue-50 text-blue-700",
                "양호": "border-emerald-200 bg-emerald-50 text-emerald-700",
              };

              return (
                <div
                  key={`mixed-use-${index}`}
                  className={`border rounded-2xl p-5 ${statusColor[item.status]}`}
                >
                  <div className="flex items-center justify-between mb-3 gap-3">
                    <div className="font-bold text-slate-900">
                      {item.title}
                    </div>

                    <div className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-current whitespace-nowrap">
                      {item.status}
                    </div>
                  </div>

                  <div className="text-sm leading-relaxed text-slate-700">
                    {item.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="도시계획 · 심의 자동 분석"
          subtitle="건축심의 · 경관심의 · 영향평가 자동 예상"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {urbanPlanningReview.map((item, index) => {
              const statusColor = {
                "심의 예상": "border-purple-200 bg-purple-50 text-purple-700",
                "검토 필요": "border-orange-200 bg-orange-50 text-orange-700",
                "영향평가": "border-red-200 bg-red-50 text-red-700",
                "계획 검토": "border-blue-200 bg-blue-50 text-blue-700",
                "인허가 검토": "border-emerald-200 bg-emerald-50 text-emerald-700",
                "양호": "border-slate-200 bg-slate-50 text-slate-700",
              };

              return (
                <div
                  key={`urban-review-${index}`}
                  className={`border rounded-2xl p-5 ${statusColor[item.status]}`}
                >
                  <div className="flex items-center justify-between mb-3 gap-3">
                    <div className="font-bold text-slate-900">
                      {item.title}
                    </div>

                    <div className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-current whitespace-nowrap">
                      {item.status}
                    </div>
                  </div>

                  <div className="text-sm leading-relaxed text-slate-700">
                    {item.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        </div>

        <div id="section-fire">
        <SectionCard
          title="피난 · 방화 자동 검토"
          subtitle="판매시설 · 고층부 · 지하층 기준 자동 안전 분석"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fireSafetyAnalysis.map((item, index) => {
              const colorMap = {
                위험: {
                  badge: "border-red-200 bg-red-100 text-red-700",
                  card: "border-red-200 bg-red-50",
                },
                검토: {
                  badge: "border-orange-200 bg-orange-100 text-orange-700",
                  card: "border-orange-200 bg-orange-50",
                },
                양호: {
                  badge: "border-emerald-200 bg-emerald-100 text-emerald-700",
                  card: "border-emerald-200 bg-emerald-50",
                },
              };

              return (
                <div
                  key={`fire-safety-${index}`}
                  className={`border rounded-2xl p-5 ${colorMap[item.level]?.card}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-bold text-slate-900">
                      {item.title}
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${colorMap[item.level]?.badge}`}
                    >
                      {item.level}
                    </div>
                  </div>

                  <div className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="법규 계산 엔진"
          subtitle="주차 · 피난계단 · 일조 · 조경 자동 산정"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            <div className="border rounded-3xl p-5 bg-slate-50">
              <div className="text-lg font-bold text-slate-900 mb-4">
                주차장법 자동 계산
              </div>

              <div className="space-y-3">
                {legalParkingCalculation.map((item, index) => (
                  <div
                    key={`parking-calc-${index}`}
                    className="bg-white border rounded-2xl p-4 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {item.use}
                      </div>

                      <div className="text-xs text-slate-500 mt-1">
                        {item.legalLaw}
                      </div>

                      <div className="text-xs text-slate-500 mt-1">
                        {item.legalUnit}㎡당 1대 기준
                      </div>

                      <div className="text-xs text-slate-500 mt-1">
                        장애인 {item.disabledParking}대 · 전기차 {item.evParking}대
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs text-slate-500">
                        필요 주차
                      </div>

                      <div className="text-2xl font-bold text-emerald-700">
                        {item.requiredParking}대
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border rounded-3xl p-5 bg-slate-50">
              <div className="text-lg font-bold text-slate-900 mb-4">
                피난 · 방화 자동 계산
              </div>

              <div className="space-y-4">
                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-sm text-slate-500 mb-2">
                    필요 직통계단 수
                  </div>

                  <div className="text-3xl font-bold text-slate-900">
                    {stairCalculation.requiredStairs}개
                  </div>
                </div>

                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-sm text-slate-500 mb-2">
                    특별피난계단
                  </div>

                  <div className={`text-2xl font-bold ${stairCalculation.specialEvacuationRequired ? "text-red-600" : "text-emerald-700"}`}>
                    {stairCalculation.specialEvacuationRequired ? "필요" : "일반 검토"}
                  </div>
                </div>

                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-sm text-slate-500 mb-2">
                    피난거리 기준
                  </div>

                  <div className="text-xl font-bold text-slate-900">
                    {stairCalculation.evacuationDistance}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-2xl p-5 bg-white">
              <div className="text-sm text-slate-500 mb-2">
                일조사선 검토
              </div>

              <div className={`text-2xl font-bold ${sunlightAnalysis.applicable ? "text-orange-600" : "text-emerald-700"}`}>
                {sunlightAnalysis.status}
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-white">
              <div className="text-sm text-slate-500 mb-2">
                필요 조경면적
              </div>

              <div className="text-2xl font-bold text-emerald-700">
                {landscapeAreaCalculation.requiredLandscape.toLocaleString()}㎡
              </div>

              <div className="text-xs text-slate-500 mt-2">
                {landscapeAreaCalculation.law}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="승강기 검토"
          subtitle="연면적 및 용도 기준 예상 승강기 산정"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">
                승객용 승강기
              </div>

              <div className="text-4xl font-bold mt-3">
                {passengerElevatorCount}대
              </div>

              <div className="text-xs text-slate-500 mt-3">
                연면적 약 15,000㎡당 1대 기준
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">
                비상용 승강기
              </div>

              <div className="text-4xl font-bold mt-3">
                {emergencyElevatorCount}대
              </div>

              <div className="text-xs text-slate-500 mt-3">
                고층 및 대규모 건축물 기준 검토
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <div className="text-sm text-slate-500">
                피난용 승강기
              </div>

              <div className="text-4xl font-bold mt-3">
                {evacuationElevatorCount}대
              </div>

              <div className="text-xs text-slate-500 mt-3">
                초고층 및 피난계획 기준 검토
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5">
            <div className="text-sm font-semibold text-slate-700 mb-3">
              검토 참고 사항
            </div>

            <div className="space-y-2 text-sm text-slate-600">
              <div>• 승객용 / 비상용 / 피난용 별도 검토 필요</div>
              <div>• 호텔 및 판매시설 피크타임 추가 검토 필요</div>
              <div>• 소방법 및 피난규정 별도 확인 필요</div>
              <div>• 실제 계획 시 승강기 Traffic Analysis 권장</div>
            </div>
          </div>
        </SectionCard>

        </div>

        <div id="section-laws">
        <SectionCard
          title="용도별 자동 법규 검토"
          subtitle="계획 용도별 주요 법규 및 검토 항목"
        >
          <div className="space-y-4">
            {[...new Set(autoLawGuides.map((item) => item.use))].map((use) => {
              const laws = autoLawGuides.filter((item) => item.use === use);

              return (
                <div
                  key={use}
                  className="border rounded-2xl p-4 bg-slate-50 flex flex-col lg:flex-row lg:items-start gap-4"
                >
                  <div className="min-w-[120px] font-bold text-slate-900 pt-2">
                    {use}
                  </div>

                  <div className="flex flex-wrap gap-3 flex-1">
                    {laws.map((law, index) => (
                      <div
                        key={`${use}-${law.law}-${index}`}
                        className="bg-white border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-800">
                            {law.law} {law.article}
                          </div>

                          <div className="text-xs text-slate-500 mt-1 whitespace-nowrap">
                            {law.description}
                          </div>
                        </div>

                        <a
                          href={getLawLink(law.law, law.article)}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-emerald-100 whitespace-nowrap"
                        >
                          바로가기
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="법규 및 지침 검토"
          subtitle="프로젝트별 검토 법규 및 계획 지침"
        >
          <div className="flex flex-wrap gap-3">
            <a
              href={getLawLink("건축법", "제56조")}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm hover:bg-emerald-50"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  건축법 제56조
                </div>

                <div className="text-xs text-slate-500 mt-1">
                  건폐율 및 용적률 기준
                </div>
              </div>

              <div className="text-xs font-semibold text-emerald-700">
                바로가기
              </div>
            </a>

            <a
              href={getLawLink("주차장법", "시행령 제6조")}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm hover:bg-emerald-50"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  주차장법 시행령 제6조
                </div>

                <div className="text-xs text-slate-500 mt-1">
                  부설주차장 설치 기준
                </div>
              </div>

              <div className="text-xs font-semibold text-emerald-700">
                바로가기
              </div>
            </a>

            <a
              href={getLawLink("국토의 계획 및 이용에 관한 법률", "제77조")}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm hover:bg-emerald-50"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  국토계획법 제77조
                </div>

                <div className="text-xs text-slate-500 mt-1">
                  용도지역 및 용적률 기준
                </div>
              </div>

              <div className="text-xs font-semibold text-emerald-700">
                바로가기
              </div>
            </a>

            <a
              href={getSeoulLawLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm hover:bg-emerald-50"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  서울시 자치법규
                </div>

                <div className="text-xs text-slate-500 mt-1">
                  서울시 건축 및 도시계획 조례
                </div>
              </div>

              <div className="text-xs font-semibold text-emerald-700">
                바로가기
              </div>
            </a>

            <a
              href={getSewoonPlanLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm hover:bg-emerald-50"
            >
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  세운재정비촉진계획
                </div>

                <div className="text-xs text-slate-500 mt-1">
                  특별계획구역 및 계획지침
                </div>
              </div>

              <div className="text-xs font-semibold text-emerald-700">
                바로가기
              </div>
            </a>
          </div>
        </SectionCard>

        <SectionCard title="추가 검토 법규">
          <div className="print-hidden flex justify-end mb-4">
            <button
              onClick={addLawReference}
              className="bg-black text-white px-4 py-2 rounded-xl"
            >
              법규 추가
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {lawReferences.map((item, index) => (
              <div
                key={`law-${index}-${item.law}`}
                className="bg-slate-50 border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm"
              >
                <div>
                  <input
                    value={item.law}
                    onChange={(e) =>
                      updateLawReference(index, "law", e.target.value)
                    }
                    placeholder="법규명"
                    className="border rounded-xl px-3 py-2 bg-white text-sm mb-2"
                  />

                  <input
                    value={item.article}
                    onChange={(e) =>
                      updateLawReference(index, "article", e.target.value)
                    }
                    placeholder="조항"
                    className="border rounded-xl px-3 py-2 bg-white text-sm"
                  />
                </div>

                {item.law && (
                  <a
                    href={getLawLink(item.law, item.article)}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-emerald-100 whitespace-nowrap"
                  >
                    바로가기
                  </a>
                )}

                <button
                  onClick={() => deleteLawReference(index)}
                  className="bg-red-50 text-red-600 rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  삭제
                </button>
              </div>
            ))}
          </div>
        </SectionCard>

        </div>

        <div id="section-report">

        <SectionCard title="저장된 프로젝트">
          <div className="space-y-3">
            {projectSlots.length === 0 && (
              <div className="text-slate-500 text-sm">
                저장된 프로젝트 없음
              </div>
            )}

            {projectSlots.map((project) => (
              <div
                key={project.id}
                className="border rounded-2xl p-4 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold">{project.projectTitle}</div>
                  <div className="text-sm text-slate-500 mt-1">
                    {project.savedAt}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => loadProjectSlot(project)}
                    className="bg-black text-white px-4 py-2 rounded-xl"
                  >
                    불러오기
                  </button>

                  <button
                    onClick={() => deleteProjectSlot(project.id)}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-xl border border-red-200"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        </div>
      </div>
    </div>
  </div>
  );
}
