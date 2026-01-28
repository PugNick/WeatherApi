import Error from '../../assets/images/icon-error.svg';
import Retry from '../../assets/images/icon-retry.svg';

export default function API_Error({ onRetry }) {
    return (
        <div className='flex flex-col items-center justify-center gap-4 text-center mt-10'>
            <div className='size-10'>
                <img className='w-full h-full' src={Error} alt="Error" />
            </div>
            <div className='flex flex-col items-center gap-6'>
                <h2 className='text-5xl font-bold'>Something went wrong</h2>
                <div className='max-w-md'>
                    <span className='text-md w-full '>We couldn't connect to the server (API error). Please try again in a few moments.</span>
                </div>
            </div>
            <div>
                <button onClick={onRetry} className='cursor-pointer bg-neutral-800 flex gap-3 items-center px-4 py-2 rounded-lg hover:bg-neutral-700 transition'>
                    <img src={Retry} alt="Retry" />
                    Retry
                </button>
            </div>
        </div>
    );

}