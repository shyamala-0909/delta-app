
mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    style: "mapbox://styles/mapbox/streets-v12",
    center:listing.geometry.coordinates,
    zoom: 10
});

map.on('load', () => {
    const marker = new mapboxgl.Marker({ color: "red" })
        .setLngLat(listing.geometry.coordinates)
        .setPopup(
            new mapboxgl.Popup({offset : 25}).setHTML(
                `<p><h6>${listing.location} </h6>Exact location provided after booking</p>`
            )
        )
        .addTo(map);
});