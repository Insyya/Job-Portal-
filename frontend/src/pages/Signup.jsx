import { useSearchParams } from 'react-router-dom'
import ComingSoon from './ComingSoon.jsx'

const roleNames = { employer: 'Employer', job_seeker: 'Job Seeker' }

export default function Signup() {
  const [params] = useSearchParams()
  const roleName = roleNames[params.get('role')]

  return (
    <ComingSoon title={roleName ? `Sign up as ${roleName}` : 'Sign up'}>
      Sign-up is coming soon. It will be connected to the Django backend.
    </ComingSoon>
  )
}
