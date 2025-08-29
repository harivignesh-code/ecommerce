import React from 'react'
import "./Web1.css"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import img1 from '../Assets/logo.png';
import food from '../Assets/food 1.png'
import food2 from '../Assets/food 2.png'
import food3 from '../Assets/food 3.png'
import food4 from '../Assets/food 4.png'
import food5 from '../Assets/food 5.png'
import food6 from '../Assets/food 6.png'
import banner1 from '../Assets/banner1.png'
import banner2 from '../Assets/banner2.png'
import banner3 from '../Assets/banner3.png'
import banner4 from '../Assets/banner4.png'
import grid1 from '../Assets/grid1.png'
import grid2 from '../Assets/grid2.png'
import grid3 from '../Assets/grid3.png'
import grid4 from '../Assets/grid4.png'
import grid5 from '../Assets/grid5.png'
import stamp1 from '../Assets/stamp1.png'
import stamp2 from '../Assets/stamp2.png'



const Page2 = () => {
  return (
    <div>
      <div className='circle'>
        <Col>
          <img src={food} className='innercircle1' xxxxx roundedCircle />
        </Col>
        <Col>
          <img src={food2} className='innercircle1' roundedCircle />
        </Col>
        <Col>
          <img src={food3} className='innercircle1' roundedCircle />
        </Col>
        <Col>
          <img src={food4} className='innercircle1' roundedCircle />
        </Col>
        <Col>
          <img src={food5} className='innercircle1' roundedCircle />
        </Col>
        <Col>
          <img src={food6} className='innercircle1' roundedCircle />
        </Col>
      </div>
      <div className='productname'>
        <label className='productname1'>Frozen Food <p className='ulla'>125+ Products</p></label>
        <label className='productname1'>Vegtables <p className='ulla'>125+ Products</p></label>
        <label className='productname1'>Drinks & Juice <p className='ulla'>125+ Products</p></label>
        <label className='productname1'>Animals Food <p className='ulla'>125+ Products</p></label>
        <label className='productname1'>Dairy & Eggs <p className='ulla'>125+ Products</p></label>
        <label className='productname1'>Snacks <p className='ulla'>125+ Products</p></label>



      </div>
      <div className='banner'>
        <Col>
          <img src={banner1} className='innerbanner' table />
        </Col>
        <Col>
          <img src={banner2} className='innerbanner' table />
        </Col>
        <Col>
          <img src={banner3} className='innerbanner' table />
        </Col>
        <Col>
          <img src={banner4} className='innerbanner' table />
        </Col>



      </div>
      <div>
        <label className='shop1'><p className='text'>Flash Sales Today</p></label>
      </div>
      <div>
        <Row className='grid1'>
          <Col className='grid'>
            <img src={grid1} rounded />
          </Col>
          <Col className='grid'>
            <img src={grid2} rounded />
          </Col>
          <Col className='grid'>
            <img src={grid3} rounded />
          </Col>
          <Col className='grid'>
            <img src={grid4} rounded />
          </Col>
          <Col className='grid'>

            <img src={grid5} rounded />

          </Col>
        </Row>
      </div>
      <div>
        <div className='phone1'>
          <div className='phone'>1</div>
          <div className='phone'></div>
          <div className='phone'></div>
          <div className='phone'></div>
          <div className='phone'></div>
        </div>

      </div>

      <div>
        <Row className='stamp'>
          <Col className='stamp1'>
            <img src={stamp1} rounded />
          </Col>
          <Col className='stamp1'>
            <img src={stamp2} rounded />
          </Col>
        </Row>



      </div>
    </div>
  )
}

export default Page2