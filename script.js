// ========================================
// Initialize Main Location Map
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    
    if (document.getElementById('main-map')) {
        
        // Center roughly on Manolo Fortich
        const map = L.map('main-map', {
            scrollWheelZoom: false // Prevents page from getting stuck when scrolling
        }).setView([8.365, 124.865], 14);

        // *** USING ESRI DARK GRAY CANVAS (NO API KEY NEEDED) ***
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 16,
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
        }).addTo(map);

        // Array of Locations
        const locations = [
            { name: "My Home", lat: 8.253992690636233, lng: 124.81538768189324, type: "home", desc: "Where I came from." },
            { name: "Northern Bukidnon State College (NBSC)", lat: 8.3601644, lng: 124.8683384, type: "home", desc: "My school." },
            { name: "Jollibee Manolo Fortich", lat: 8.3674375, lng: 124.8654375, type: "food", desc: "Favorite fast food spot." },
            { name: "Our Lady of Immaculate Conception Parish Church", lat: 8.3685938, lng: 124.8657909, type: "landmark", desc: "Local Catholic church." },
            { name: "Manolo Fortich Police Station", lat: 8.3695000, lng: 124.8640000, type: "emergency", desc: "Local police headquarters." },
            { name: "Manolo Fortich Fire Station", lat: 8.3670000, lng: 124.8620000, type: "emergency", desc: "Bureau of Fire Protection." },
            { name: "Manolo Fortich Municipal Hall", lat: 8.3690000, lng: 124.8660000, type: "landmark", desc: "Local government center." },
            { name: "Public Market", lat: 8.3655000, lng: 124.8645000, type: "food", desc: "Local wet and dry market." },
            { name: "Camp Phillips (Del Monte)", lat: 8.3850000, lng: 124.8800000, type: "landmark", desc: "Historical golf course and pineapple plantation." },
            { name: "Manolo Fortich National High School", lat: 8.3630000, lng: 124.8700000, type: "home", desc: "Local public high school." },
            { name: "Barangay Hall", lat: 8.3610000, lng: 124.8660000, type: "emergency", desc: "Local barangay office." }
        ];

        // Colors based on type
        const iconColors = {
            home: "#10b981",      // Emerald Green
            food: "#ef4444",      // Red
            emergency: "#3b82f6", // Blue
            landmark: "#f59e0b"   // Amber
        };

        // Function to create a glowing custom marker
        function createIcon(type) {
            const color = iconColors[type];
            return L.divIcon({
                className: '',
                html: `<div style="
                    background-color: ${color}; 
                    width: 16px; 
                    height: 16px; 
                    border-radius: 50%; 
                    border: 3px solid #0b0f19; 
                    box-shadow: 0 0 15px ${color};
                "></div>`,
                iconSize: [22, 22],
                iconAnchor: [11, 11],
                popupAnchor: [0, -11]
            });
        }

        // Add markers to map
        locations.forEach(loc => {
            L.marker([loc.lat, loc.lng], { icon: createIcon(loc.type) })
                .addTo(map)
                .bindPopup(`<div style="font-family: 'Poppins', sans-serif;"><b style="color: #8b5cf6; font-size: 1.1rem;">${loc.name}</b><br><span style="color: #94a3b8; font-size: 0.9rem;">${loc.desc}</span></div>`);
        });

        // Fix rendering issue on load
        setTimeout(() => { map.invalidateSize(); }, 500);
    }
});