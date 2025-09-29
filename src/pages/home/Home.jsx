import React, { useContext } from 'react'
import Layout from '../../components/layout/Layout'
import HeroSection from '../../components/heroSection/HeroSection'
import Filter from '../../components/filter/Filter'
import ProductCard from '../../components/productCard/ProductCard'
import Testimonial from '../../components/testimonial/Testimonial';
import Track from '../../components/track/Track'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, deleteFromCart } from '../../redux/CartSlice'


function Home() {
  const dispatch = useDispatch();
  const cartItem = useSelector((state) => state.cart)

  const aadCart = () => {
    dispatch(addToCart("shirt"));
  }

  const deleteCart = () => {
    dispatch(deleteFromCart("shirt"))
  }
  return (
    <Layout>
      <div className="flex justify-center gap-4 my-4">
        <button className="bg-gray-50 px-4 py-2 border" onClick={aadCart}>Add</button>
        <button className="bg-gray-50 px-4 py-2 border" onClick={deleteCart}>Del</button>
      </div>

      <HeroSection />
      <Filter />
      <ProductCard />
      <Track />
      <Testimonial />
    </Layout>

  )
}

export default Home