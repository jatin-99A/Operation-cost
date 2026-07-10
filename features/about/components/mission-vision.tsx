import { Target, Eye } from "lucide-react";

export default function MissionVision() {

    return (

        <section className="max-w-5xl mx-auto px-4 py-20">
            <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-blue-50 rounded-3xl p-8">

                    <div className="w-14 h-14 flex items-center justify-center rounded-[100%] bg-blue-600">
                        <Target className="text-white" />
                    </div>
                    <h2 className="font-bold text-xl">
                        Our Mission
                    </h2>

                    <p>
                        To make advanced orthopedic surgery accessible and affordable for every Indian family through transparent pricing, world-class surgeons, and compassionate care that puts the patient first.
                    </p>
                </div>

                <div className="bg-slate-100 rounded-3xl p-8">
                    <div className="w-14 h-14 flex items-center justify-center rounded-[100%] bg-blue-950">
                    <Eye className="text-white " />
                    </div>
                    <h2 className="font-bold text-xl">
                        Our Vision
                    </h2>
                    <p>
                        To become India's most trusted orthopedic care platform where cutting-edge robotic technology, evidence-based treatment, and seamless insurance support come together to deliver life-changing outcomes.To become India's most trusted orthopedic care platform.
                    </p>
                </div>
            </div>
        </section>

    )

}