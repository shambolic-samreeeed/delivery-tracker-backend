export const generateTrackingId = () =>{
    const random = Math.floor(10000+ Math.random()*90000);
    return `TRK-${Date.now()}-${random}`;
};