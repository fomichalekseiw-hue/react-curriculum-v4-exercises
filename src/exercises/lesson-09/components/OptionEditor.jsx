import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import styles from '../StudentWork.module.css';

export function OptionEditor({ questionId, option, index, canDelete }) {
  const { dispatch } = useContext(SurveyContext);
  const [workingOption, setWorkingOption] = useState(option);

  const handleSave = () => {
    if (!workingOption.trim()) return;
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId,
        optionIndex: index,
        newText: workingOption.trim(),
      },
    });
  };

  const handleDelete = () => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: { questionId, optionIndex: index },
    });
  };

  return (
    <li className={styles['option-input-row']}>
      <input
        type="text"
        value={workingOption}
        onChange={(e) => setWorkingOption(e.target.value)}
        className={styles['option-input']}
      />
      <div className={styles['option-actions']}>
        <button
          onClick={handleSave}
          className={styles['option-edit-btn']}
          disabled={!workingOption.trim() || workingOption === option}
        >
          Save
        </button>
        <button
          onClick={handleDelete}
          className={styles['option-delete-btn']}
          disabled={!canDelete}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
