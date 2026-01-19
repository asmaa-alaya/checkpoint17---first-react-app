import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Mybody() {
  return (
    <div >
        <h2>Popular recipes</h2>
        <div className='cards'>
     <Card style={{ width
        : '18rem' }}>
      <Card.Img className="imgcard" variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs13kyoQZGlwBCUi73VW5UJvtV93NT5iEonQ&s" />
      <Card.Body className='cardbody'>
        <Card.Title>Pizza</Card.Title>
        <Card.Text>
          Italian flavours and cheese
        </Card.Text>
        <Button variant="primary">Command</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img className="imgcard" variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOsYOnhSQXYIbmGMrYCVUmYeIMnX22FTHewA&s" />
      <Card.Body className='cardbody'>
        <Card.Title>Hmbrger</Card.Title>
        <Card.Text>
         Juicy and flavorful
        </Card.Text>
        <Button variant="primary">Command</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img className="imgcard" variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ38zDZISHMKPQHHC7w29QRSYNjh56WuLKig&s"/>
      <Card.Body className='cardbody'>
        <Card.Title>Salad</Card.Title>
        <Card.Text>
          Healthy and Fresh
        </Card.Text>
        <Button variant="primary">Command</Button>
      </Card.Body>
    </Card>
    <hr/>
    </div>

    </div>
  )
}

export default Mybody
