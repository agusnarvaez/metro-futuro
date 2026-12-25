import React from 'react'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import credentials from '../credentials';

const containerStyle = {
  width: '100%',
  height: '100%'
}


function Map({coordinates}) {
    const center = {
        lat: coordinates.lat,
        lng: coordinates.lon // Aquí asignas el valor correcto a lng
      }
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: credentials.mapsKey,
    language: 'es'
  })

  return isLoaded ? (
    <div className="MapComponent" style={{width: "100%", height: "100%"}}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={15}
      >
        { /* Child components, such as markers, info windows, etc. */ }
        <Marker
          position={{ lat: coordinates.lat, lng: coordinates.lon }}
          // Aquí puedes añadir más opciones al marcador si es necesario
        />
      </GoogleMap>
      </div>
  ) : <></>
}

export default React.memo(Map)