import { useLocation } from "react-router-dom";
import AppBar from "../components/AppBar";

function CafeMap() {
    const location = useLocation();
    const cafe = location.state?.cafe;

    if (!cafe) return <div>카페 정보를 찾을 수 없습니다.</div>

    return (
        <div>
            <AppBar /> {/* ⭐ 상단 앱 바 */}

            <div style={{ padding: "20px" }}>
                <h2>{cafe.name}</h2>

                <iframe
                    title="map"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: "12px", marginTop: "10px" }}
                    src={`https://www.google.com/maps?q=${cafe.location}&output=embed`}
                ></iframe>
            </div>
        </div>
    );
}

export default CafeMap;