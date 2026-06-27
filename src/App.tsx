import React from 'react'
import { ProductList } from './components/ProductList'
import { SaleForm } from './components/SaleForm'

export const App = () => {
  return (
    <div>
      <h1>Sales Management App</h1>
      <ProductList />
      <SaleForm />
    </div>
  )
}