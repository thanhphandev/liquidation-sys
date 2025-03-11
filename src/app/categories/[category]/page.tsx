import React from 'react'

const Category = async ({ params }: { params: Promise<{ category: string }> }) => {
    const category = (await params).category;
    return (
        <div>
            Xin chao
        </div>
    )
}

export default Category