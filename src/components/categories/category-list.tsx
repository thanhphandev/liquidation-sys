"use client";

import { DataTable } from '@/components/categories/category-table';
import { Button } from '@/components/ui/button';
import { columns } from '@/components/categories/column';
import React, { useState } from 'react';
import { ModalAction } from '@/components/widgets/modal-action';
import { CategoryType } from '@/models/category.model';
import { CategoryForm } from './category-form';

const CategoryList = ({ data }: { data: CategoryType[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Danh Mục</h1>
        <Button onClick={() => setIsOpen(true)}>Thêm Danh Mục</Button>
      </div>
      <DataTable columns={columns} data={data} />

      <ModalAction isOpen={isOpen} setIsOpen={setIsOpen} title="Thêm Danh Mục">
        <CategoryForm />
      </ModalAction>
    </>
  );
};

export default CategoryList;
