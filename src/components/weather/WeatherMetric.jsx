export default function WeatherMetric({ label, value }) {
    return (
        <div className="flex flex-col  rounded-lg bg-neutral-800 p-4 gap-6 border-2 border-neutral-600 ">
            <p className=" text-xs text-neutral-400 lg:text-lg">{label}</p>
            <p className="text-2xl font-light lg:">{value}</p>
        </div>
    );
}
