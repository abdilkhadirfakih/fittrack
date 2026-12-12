import { useActivities } from '../../hooks/useFitTrack';
import { Sayfa, Baslik, Kart, Yazi, Yukleniyor } from '../../components/UI';
import { COLORS } from '../../constants/theme';
import { kisiselRekorlar } from '../../utils/records';
import { sureFormatla, sayiFormatla } from '../../utils/calculations';

export default function Rekorlar() {
  const { data: activities, loading, error } = useActivities();
  if (loading) return <Yukleniyor />;
  if (error) return <Sayfa><Baslik>Kişisel rekorlar</Baslik><Yazi>Veriler alınamadı.</Yazi></Sayfa>;
  const records = kisiselRekorlar(activities || []);
  const items = [
    ['En uzun aktivite', sureFormatla(records.duration), COLORS.blue],
    ['En uzun mesafe', `${records.distance.toFixed(2)} km`, COLORS.peach],
    ['En yüksek günlük adım', `${sayiFormatla(records.dailySteps)} adım`, COLORS.rose],
    ['En uzun aktivite serisi', `${records.streak} gün`, COLORS.lavender],
  ];
  return (
    <Sayfa>
      <Baslik>Kişisel rekorlar</Baslik>
      <Yazi>Tüm aktivite geçmişine göre kişisel en iyi değerlerin.</Yazi>
      {!activities?.length && <Yazi>Henüz aktivite kaydı bulunamadı.</Yazi>}
      {items.map(([label, value, color]) => (
        <Kart key={label} style={{ backgroundColor: color }}>
          <Yazi>{label}</Yazi>
          <Yazi bold style={{ fontSize: 28 }}>{value}</Yazi>
        </Kart>
      ))}
    </Sayfa>
  );
}
