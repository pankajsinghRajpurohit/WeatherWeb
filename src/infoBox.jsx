import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';



export default function infoBox({info}){
    const INIT_URL ="https://plus.unsplash.com/premium_photo-1669809948017-518b5d800d73?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
  

    return(
        <>
        <div className="infoBox">
            <h1>weather app</h1>
        </div>
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <div>Temprature : {info.temp}</div>
          <div>Humdity  : {info.humidity}</div>
          <div>TempMax : {info.tempMax}</div>
          <div>TempMin : {info.tempMin}</div>
        </Typography>
      </CardContent>
     
    </Card>
        
        </>

    )

}