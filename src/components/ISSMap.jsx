import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import MapController from './MapController'

const ISSMap = () => {

    const url = "https://api.wheretheiss.at/v1/satellites/25544"

    const [issLoc, setIssLoc] = useState(
        {
            latitude: 0,
            longitude: 0,
        }
    )

    const fetchIssLoc = async () => {

        try {
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json()

            setIssLoc({
                latitude: data.latitude,
                longitude: data.longitude,
            })
        } catch (err) {
            console.log("Error:", err);
        }
    }

    useEffect(() => {
        fetchIssLoc()

        const interval = setInterval(() => {
            fetchIssLoc()
        }, 5000)

        return () => {
            clearInterval(interval)
        }
    }, [])


    return (
        <MapContainer
            center={[20, 0]}
            zoom={2}
            className="h-[500px] w-full rounded-xl"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapController position={[issLoc.latitude, issLoc.longitude]} />

            <Marker position={[issLoc.latitude, issLoc.longitude]}>
                <Popup>
                    <>
                        <h2 className="font-bold text-red-800">International Space Station</h2>
                        <p>Latitude: {issLoc.latitude}</p>
                        <p>Longitude: {issLoc.longitude}</p>
                    </>
                </Popup>
            </Marker>
        </MapContainer>
    )
}

export default ISSMap
