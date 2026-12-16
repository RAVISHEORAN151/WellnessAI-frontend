import { useDispatch } from 'react-redux'
import Modal from '../ui/Modal'
import WorkoutForm from './WorkoutForm'
import useToast from '../../hooks/useToast'
import { addWorkout, updateWorkout } from '../../store/workoutsSlice'
import { estimateCalories } from '../../utils/calc'

export default function WorkoutModal({ open, workout = null, onClose }) {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  const handleSubmit = (values) => {
    const calories = estimateCalories(values.type, values.minutes)
    if (workout) {
      dispatch(updateWorkout({ id: workout.id, ...values, calories }))
      showToast('Workout updated')
    } else {
      dispatch(addWorkout({ ...values, calories }))
      showToast('Workout added')
    }
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={workout ? 'Edit workout' : 'Log workout'}>
      <WorkoutForm initial={workout} onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  )
}