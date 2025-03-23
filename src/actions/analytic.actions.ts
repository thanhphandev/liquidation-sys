"use server"

import generateLabelMonth from "@/helpers/date/generateLabelMonth";
import getWeeksFromNow from "@/helpers/date/getWeekFromNow";
import getWeeksInMonth from "@/helpers/date/getWeeksInMonth";
import { Order } from "@/models/order.model";
import { Document, Model } from "mongoose";

export async function countDocuments<T extends Document>(model: Model<T>) {
    return await model.countDocuments({})
}


export async function countDocumentsBetweenDay<T extends Document>(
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
    return await Promise.all(weeksInMonth.map((e) => countDocumentsBetweenDay(
        model,
        e.start,
        e.end
    )))
}

export async function countOrdersInMonthYear({ year, month, status = "completed" }: { year: number, month: number, status?: string }) {
    const count = await Order.countDocuments({
        status: status,
        createdAt: { $gte: new Date(year, month - 1, 1), $lte: new Date(year, month, 1) }
    });
    return count;
}

export async function countOrderEachMonth(numOfMonth: number) {
    const data = await Promise.all(generateLabelMonth(numOfMonth).map((e) => {
          const month = parseInt(e.split("/")[0]);
          const year = parseInt(e.split("/")[1]);
          return countOrdersInMonthYear({ year, month });
    }));
    return {
        labels: generateLabelMonth(numOfMonth),
        data
    }
}

export async function countOrdersEachWeekInCurrentMonth({ status = "completed" }: { status?: string }) {
    const date = new Date();
    const weekInMonth = getWeeksInMonth(date);
    const result = await Promise.all(weekInMonth.map((week) => Order.countDocuments({
        status: status,
        createdAt: {
            $gte: new Date(date.getFullYear(), date.getMonth(), week.start),
            $lte: new Date(date.getFullYear(), date.getMonth(), week.end),
        }
    })));
    return result;
}

export async function countEachWeekInCurrentMonth<T extends Document>({ model, status = "completed" }: { model: Model<T>, status?: string }) {
    const date = new Date();
    const weekInMonth = getWeeksInMonth(date);
    const result = await Promise.all(weekInMonth.map((week) => model.countDocuments({
        status: status,
        createdAt: {
            $gte: new Date(date.getFullYear(), date.getMonth(), week.start),
            $lte: new Date(date.getFullYear(), date.getMonth(), week.end),
        }
    })));
    return result;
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


