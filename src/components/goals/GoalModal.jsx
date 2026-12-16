import { useDispatch } from 'react-redux'
import Modal from '../ui/Modal'
import GoalForm from './GoalForm'
import useToast from '../../hooks/useToast'
import { addGoal, updateGoal } from '../../store/goalsSlice'

export default function GoalModal({ open, goal = null, onClose }) {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  const handleSubmit = (values) => {
    if (goal) {
      dispatch(updateGoal({ id: goal.id, ...values }))     
      showToast('Goal updated')
    } else {
      dispatch(addGoal(values))
      showToast('Goal added')
    }
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={goal ? 'Edit goal' : 'New goal'}>
      <GoalForm initial={goal} onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  )
}