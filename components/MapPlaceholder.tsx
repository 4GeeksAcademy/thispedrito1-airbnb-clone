const MapPlaceholder = () => {
  return (
    <div className="w-full h-[400px] lg:h-[calc(100vh-120px)] rounded-xl overflow-hidden sticky top-24 border border-slate-300 shadow-inner">
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed/v1/search?key=TU_API_KEY_AQUI&q=hotels+in+Spain"
        // Nota: Para que funcione al 100% necesitas una API Key de Google Cloud.
        // Mientras tanto, usaremos una versión de visualización libre:
        srcDoc={`
          <style>
            body { margin: 0; font-family: sans-serif; }
            .map-container { 
              background: #e5e3df; 
              height: 100vh; 
              display: flex; 
              align-items: center; 
              justify-content: center;
              background-image: url('https://user-images.githubusercontent.com/467214/115911425-90f77980-a400-11eb-81ba-6126f564756c.png');
              background-size: cover;
            }
            .pin {
              background: #ff385c;
              color: white;
              padding: 5px 10px;
              border-radius: 20px;
              font-weight: bold;
              font-size: 12px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.3);
            }
          </style>
          <div class="map-container">
            <div class="pin" style="position: absolute; top: 40%; left: 50%;">Ibiza: $250</div>
            <div class="pin" style="position: absolute; top: 20%; left: 30%;">Pirineos: $120</div>
            <div class="pin" style="position: absolute; top: 60%; left: 45%;">Madrid: $180</div>
          </div>
        `}
      ></iframe>
    </div>
  );
};

export default MapPlaceholder;