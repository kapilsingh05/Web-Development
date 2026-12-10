import LeftContext from './LeftContext'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className="py-10 flex items-center gap-10 h-[90vh]">
      <LeftContext/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content