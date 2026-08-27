import React, { useEffect } from 'react'
import { useMap } from 'react-leaflet'

const MapController = ({ position }) => {

    const map = useMap()

    useEffect(() => {
        if (
            !Array.isArray(position) ||
            position.length !== 2 ||
            typeof position[0] !== "number" ||
            typeof position[1] !== "number"
        ) {
            return;
        }

        map.flyTo(position, map.getZoom())
    }, [position, map])


    return null
}

export default MapController
