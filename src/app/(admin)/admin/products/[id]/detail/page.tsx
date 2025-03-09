'use client'

import React from 'react'
import { useParams } from "next/navigation";

const Page = () => {
  const { id } = useParams();
  return (
    <div>Chi tiêt {id}</div>
  )
}

export default Page