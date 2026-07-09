import { Link } from "react-router-dom";
import {
  HiDocumentText,
  HiClipboardDocumentList,
  HiWrenchScrewdriver,
  HiPlus,
  HiArrowRight,
} from "react-icons/hi2";

import Card from "../common/Card";

function TemplateCard() {
  const templates = [
    {
      name: "Production Sheet",
      icon: <HiDocumentText className="text-blue-700 text-xl" />,
    },
    {
      name: "Quality Inspection",
      icon: <HiClipboardDocumentList className="text-green-600 text-xl" />,
    },
    {
      name: "Maintenance Checklist",
      icon: <HiWrenchScrewdriver className="text-orange-500 text-xl" />,
    },
  ];

  return (
    <Card className="w-full max-w-xl">
      <div className="space-y-6">

        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-[#003B73]">
            Production Templates
          </h2>

          <p className="text-slate-500 mt-1">
            Access existing production templates or create a new one.
          </p>
        </div>

        {/* Template List */}
        <div className="space-y-3">

          {templates.map((template) => (
            <Link
              key={template.name}
              to="/fill-template"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:bg-slate-50 hover:border-blue-300 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                {template.icon}

                <span className="font-medium text-slate-700">
                  {template.name}
                </span>
              </div>

              <HiArrowRight className="text-slate-400" />
            </Link>
          ))}

        </div>

        {/* Create Template Button */}
        <Link
          to="/create-template"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#003B73] py-3 text-white font-semibold hover:bg-[#0056A6] transition duration-300"
        >
          <HiPlus className="text-xl" />
          Create New Template
        </Link>

      </div>
    </Card>
  );
}

export default TemplateCard;