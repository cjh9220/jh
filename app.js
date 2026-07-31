const places = [
  {
    name: "청주여자중학교",
    category: "근무지",
    emoji: "🏫",
    description: "매일 출근하는 나의 현재 근무지",
    address: "충청북도 청주시 서원구 사운로 60",
    lat: 36.6341,
    lng: 127.4804,
  },
  {
    name: "대전한화생명볼파크",
    category: "야구장",
    emoji: "⚾",
    description: "직관하며 힘을 얻는 한화 이글스의 홈구장",
    address: "대전광역시 중구 대종로 373",
    lat: 36.3161,
    lng: 127.4308,
  },
  {
    name: "테디헤이데이",
    category: "맛집",
    emoji: "🍕",
    description: "청주 성안길에서 만나는 레트로 감성 피자 맛집",
    address: "충청북도 청주시 상당구 상당로 89, 1층",
    lat: 36.6354,
    lng: 127.4886,
  },
  {
    name: "타볼라",
    category: "레스토랑",
    emoji: "🍝",
    description: "사직동 골목의 분위기 좋은 이탈리안 레스토랑",
    address: "충청북도 청주시 서원구 사운로46번길 21",
    lat: 36.6332,
    lng: 127.4803,
  },
];

const map = L.map("map");

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

function createPopupHtml(place) {
  return `
    <div class="popup-content">
      <div class="popup-name">${place.name}</div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-description">${place.description}</p>
      <p class="popup-address">${place.address}</p>
    </div>
  `;
}

const bounds = L.latLngBounds([]);

places.forEach((place) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: L.divIcon({
      html: `<span class="emoji-marker">${place.emoji}</span>`,
      className: "emoji-marker-container",
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -18],
    }),
  })
    .bindPopup(createPopupHtml(place))
    .addTo(map);

  bounds.extend(marker.getLatLng());
});

map.fitBounds(bounds, { padding: [50, 50] });
