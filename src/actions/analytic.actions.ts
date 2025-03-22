"use server"

import { Order } from "@/models/order.model";
import { Product } from "@/models/product.model"
import { User } from "@/models/user.model";

export async function countProducts() {
    const count = await Product.countDocuments({})
    return count;
}

export async function countOrders() {
    const count = await Order.countDocuments({})
    return count;
}

export async function countUsers() {
    const count = await User.countDocuments({})
    return count;
}

export async function countOrdersInMonthYear({ year, month, status = "completed" }: { year: number, month: number, status?: string }) {
    const count = await Order.countDocuments({
        status: status,
        createdAt: { $gte: new Date(year, month - 1, 1), $lte: new Date(year, month, 1) }
    });
    return count;
}

export async function analyzeOrdersByAddress() {
    const list = await Order.aggregate().group({
        _id: {
            province: "$province",
            district: "$district",
        },
        districtCount: { $count: {} }
    }

    ).group({
        _id: '$_id.province',
        provinceCount: { $sum: '$districtCount' },
        districts: {
            $push: {
                district: '$_id.district',
                count: '$districtCount'
            }
        }
    }).sort("-provinceCount") as Array<{
        _id: string
        provinceCount: number,
        districts:
        {
            district: string,
            count: number;
        }[]
    }
    >;

    const province: {
        provinceName: string[],
        provinceCount: number[],
        province: { 
            name: string, 
            districtsName: string[]
            districtsCount: number[], 
        }[]
    } = {
        provinceName: [],
        provinceCount: [],
        province: []
    };

    for (const item of list) {
        province.provinceName.push(item._id);
        province.provinceCount.push(item.provinceCount);
        const districtsName = [];
        const districtsCount = [];
        for(const subitem of item.districts) {
            districtsName.push(subitem.district);
            districtsCount.push(subitem.count);
        }
        province.province.push({
            name: item._id,
            districtsName,
            districtsCount,
        })
    }
    return {list, province}
}


