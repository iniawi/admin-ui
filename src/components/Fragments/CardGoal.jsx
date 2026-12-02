import React from "react";
import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import CompositionExample from "../Elements/CompositionExample";

function CardGoal(props) {
  const { data } = props;
  const chartValue = (data.presentAmount / data.targetAmount) * 100;

  return (
    <Card
      title="Goals"
      desc={
        <div className="p-2">
          <div className="flex justify-between items-center">
            <div className="flex">
              <span className="text-2xl font-bold me-4">
                ${data.targetAmount.toLocaleString()}
              </span>
              <div className="p-2 bg-gray-05 text-gray-01 rounded-md box-border">
                <Icon.Edit size={16} />
              </div>
            </div>
            <div>May, 2023</div>
          </div>
          <div className="border-b border-gray-05 my-4"></div>
          <div className="flex justify-between">
            <div>
              <div className="flex mt-3 mb-10">
                <div>
                  <Icon.Award />
                </div>
                <div className="ms-2">
                  <span className="text-gray-02">Target Achieved</span>
                  <br />
                  <span className="font-bold text-xl">
                    ${data.presentAmount.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex">
                <div>
                  <Icon.Target />
                </div>
                <div className="ms-2">
                  <span className="text-gray-02">This Month Target</span>
                  <br />
                  <span className="font-bold text-xl">
                    ${data.targetAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            <div className="ms-4 text-center">
              <CompositionExample data={chartValue} />
              <div className="flex justify-between">
                <span className="text-gray-03">$0</span>
                <span className="font-bold text-2xl">12K</span>
                <span className="text-gray-03">$20K</span>
              </div>
              <div className="mt-2">Target vs Achievement</div>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default CardGoal;
