"use server"

import generateLabelMonth from "@/helpers/date/generateLabelMonth";
import getWeeksFromNow from "@/helpers/date/getWeekFromNow";
import { Order } from "@/models/order.model";
import { Product } from "@/models/product.model";
import { Document, Model } from "mongoose";

export async function countDocuments<T extends Document>(model: Model<T>) {
    return await model.countDocuments({})
}

export async function countDocumentsBetweenDate<T extends Document>(
    model: Model<T>,
    startDate: Date,
    endDate: Date
) {
    return await model.countDocuments({
        createdAt: { $gte: new Date(startDate), $lte: new Date(endDate) }
    })
}

export async function countDocumentsEachWeek<T extends Document>(model: Model<T>) {
    const weeksInMonth = getWeeksFromNow(4);
    return await Promise.all(weeksInMonth.map((e) => countDocumentsBetweenDate(
        model,
        e.start,
        e.end
    )))
}

export async function countOrdersInMonthYear({ year, month }: { year: number, month: number }) {
    const count = await Order.countDocuments({
        createdAt: { $gte: new Date(year, month - 1, 1), $lte: new Date(year, month, 1) }
    });
    return count;
}

export async function totalRevenueBetweenDate(
    startDate: Date,
    endDate: Date,
    status: 'pending' | 'completed' | 'cancelled'
) {
    const total = await Order.aggregate()
        .match({
            status: status
        })
        .match({
            createdAt: { $gte: new Date(startDate), $lte: new Date(endDate) }
        })
        .group({
            _id: null,
            total: { $sum: "$totalPrice" }
        });
    return total[0]?.total || 0;
}

export async function totalRevenueEachWeek(status: 'pending' | 'completed' | 'cancelled' = 'completed') {
    const weeksInMonth = getWeeksFromNow(4);
    return await Promise.all(weeksInMonth.map((e) => totalRevenueBetweenDate(
        e.start,
        e.end,
        status
    )))
}

export async function totalRevenue(status: 'pending' | 'completed' | 'cancelled' = 'completed') {
    const total = await Order.aggregate()
        .match({
            status: status
        })
        .group({
            _id: null,
            total: { $sum: "$totalPrice" }
        });
    return total[0]?.total || 0;
}

export async function countOrderEachMonth(numOfMonth: number) {
    const months = generateLabelMonth(numOfMonth);
    const data = await Promise.all(months.map((e) => {
        const month = parseInt(e.split("/")[0]);
        const year = parseInt(e.split("/")[1]);
        return countOrdersInMonthYear({ year, month });
    }));
    return months.map((e, i) => ({
        month: e,
        order: data[i]
    }))
}

export async function analyzeOrdersByAddress() {
    const list = await Order.aggregate()
        .group({
            _id: {
                province: "$province",
                district: "$district",
            },
            districtCount: { $count: {} }
        }).group({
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
        for (const subitem of item.districts) {
            districtsName.push(subitem.district);
            districtsCount.push(subitem.count);
        }
        province.province.push({
            name: item._id,
            districtsName,
            districtsCount,
        })
    }
    return { list, province }
}

export const countProduct = async () => {
    return countDocuments(Product);
}

export const countOrder = async () => {
    return countDocuments(Order);
}

export const countProductEachWeek = async () => {
    return countDocumentsEachWeek(Product);
}

export const countOrderEachWeek = async () => {
    return countDocumentsEachWeek(Order);
}


