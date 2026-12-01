import React from "react";
import MainLayout from "../components/Layouts/MainLayout";
import Card from "../components/Elements/Card";

const lorem =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, autem porro asperiores numquam sed veritatis debitis beatae amet laboriosam fuga pariatur sapiente suscipit culpa facere voluptatem. Repellat asperiores doloribus earum!";

function dashboard() {
  return (
    <>
      <MainLayout>
        <div className="grid sm:grid-cols-12 sm:grid-rows-3 gap-6 h-full">
          <div className="sm:col-span-4">
            <Card title="Total Balance" desc={lorem} />
          </div>
          <div className="sm:col-span-4">
            <Card title="Goals" desc={lorem} />
          </div>
          <div className="sm:col-span-4">
            <Card title="Upcoming Bill" link="/bills" desc={lorem} />
          </div>
          <div className="sm:col-span-4 sm:row-span-2">
            <Card
              title="Recent Transactions"
              link="/transactions"
              desc={lorem}
            />
          </div>
          <div className="sm:col-span-8">
            <Card title="Statistics" desc={lorem} />
          </div>
          <div className="sm:col-span-8">
            <Card title="Expenses Breakdown" desc={lorem} />
          </div>
        </div>
      </MainLayout>
    </>
  );
}

export default dashboard;
