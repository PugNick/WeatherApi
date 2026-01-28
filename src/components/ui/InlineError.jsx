export default function InlineError({ message }) {
    if (!message) return null;

    return (
        <div className="mt-6 flex items-center justify-center text-center">
            <p className=" font-bold text-yellow-500 text-xl">{message}</p>
        </div>
    );
}