import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * The favicon is Failenn's signature: the long looped F with the rest of the name
 * tucked into it. Same strokes as the intro (STROKES in components/tag-intro.tsx),
 * in scan coordinates, weighted a touch heavier so it holds up at tab size.
 */
const SIG: { d: string; w: number }[] = [
  { d: "M 885 618 C 930 555 990 480 1043 410", w: 1.0 },
  { d: "M 918 630 L 938 655", w: 0.8 },
  { d: "M 230 1712 C 185 1755 115 1770 118 1705 C 125 1600 290 1390 470 1170 C 700 890 1010 530 1230 290 C 1300 215 1355 150 1392 128 C 1405 150 1380 210 1330 285 C 1220 450 1060 600 940 700 C 860 770 790 850 730 915", w: 0.55 },
  { d: "M 560 1008 C 660 935 800 845 990 752", w: 1.0 },
  { d: "M 952 990 C 925 958 878 975 873 1012 C 868 1042 905 1042 928 1012 C 942 994 950 984 953 984 C 951 1010 956 1030 978 1030", w: 1.0 },
  { d: "M 1035 990 C 1045 1010 1060 1025 1085 1030", w: 1.0 },
  { d: "M 1215 815 C 1195 880 1150 960 1090 1030 C 980 1140 800 1300 640 1420 C 590 1460 545 1475 545 1468 C 600 1400 760 1240 900 1120 C 940 1085 980 1060 1000 1045", w: 0.8 },
  { d: "M 1150 1000 C 1125 985 1100 1005 1105 1030 C 1110 1045 1135 1035 1150 1010 C 1152 1025 1160 1040 1175 1035 C 1185 1020 1190 1005 1195 995 C 1192 1020 1198 1040 1215 1035 C 1230 1025 1240 1005 1245 995 C 1245 1020 1250 1040 1265 1040 C 1290 1035 1300 1010 1310 1000 C 1320 1015 1325 1030 1335 1035 C 1350 1020 1365 1005 1380 1005 C 1395 1010 1400 1035 1420 1040 C 1440 1042 1455 1050 1462 1068", w: 1.0 },
  { d: "M 870 1103 C 900 1118 940 1127 990 1128 L 1345 1140", w: 0.55 },
  { d: "M 1330 1082 C 1400 1072 1480 1078 1540 1102", w: 1.0 },
];

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="64" height="64" viewBox="60 80 1560 1740">
          {SIG.map((s) => (
            <path key={s.d} d={s.d} fill="none" stroke="#1c1b1a" strokeWidth={26 + 34 * s.w} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
