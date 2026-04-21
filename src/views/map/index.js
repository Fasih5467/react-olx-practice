import { useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap ,Marker} from 'react-leaflet';
import "./map.css";
import "leaflet/dist/leaflet.css";

function MapBox() {

  const [location, setLocation] = useState([24.8607, 67.0011 ])
  const zoom_level = 16;
  const mapRef = useRef();




  












  return (

    <>
      {/* <iframe width="500" height="300" src="https://api.maptiler.com/maps/d1af49a4-fe0e-4be2-90e3-30d6086edfcf/?key=EBZXpF31rcS3ywTZWCoW#1.0/0.00000/0.00000"></iframe> */}
       
        <MapContainer center={[24.8607, 67.0011 ]} zoom={13}>
        <TileLayer
          attribution='<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
          url="https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=EBZXpF31rcS3ywTZWCoW"
        />
         <Marker position={location}>
  
          </Marker>    
        
         </MapContainer>
        

     {/* <iframe width="100%" height="300" src="https://api.maptiler.com/maps/d1af49a4-fe0e-4be2-90e3-30d6086edfcf/?key=EBZXpF31rcS3ywTZWCoW#1.0/0.00000/0.00000"></iframe> */}
         {/* <Marker position={location}>
          !
          </Marker> */}    

    </>



  );
}

export default MapBox;
