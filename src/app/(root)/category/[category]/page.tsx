import React from 'react'

const Category = async ({ params }: { params: Promise<{ category: string }> }) => {
    const category = (await params).category;
    return (
        <div>
            {category}
        </div>
    )
}

export default Category