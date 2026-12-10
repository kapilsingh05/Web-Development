import {ArrowUpRight} from 'lucide-react';

const LeftContext = () => {
  return (
    <div className="flex flex-col justify-between h-full w-1/3">
      <div className='p-6'>
        <h3 className='mb-9 text-6xl font-bold'>Prospective <br/> <span>Customer</span> <br/> Segmentation</h3>
        <p className='text-xl py-5 font-medium text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas facilis eveniet dolor corporis porro repellat nam nobis</p>
      </div>
      <div className='p-8'>
        <ArrowUpRight size={70} />
      </div>
    </div>
  )
}

export default LeftContext