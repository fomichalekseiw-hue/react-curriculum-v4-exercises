import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import { OptionEditor } from './OptionEditor';
import styles from '../StudentWork.module.css';

// Question Item Component - Students will add Edit/Delete functionality here
export function QuestionItem({ question }) {
  //HINT: use these with controlled form
  const [workingText, setWorkingText] = useState(question.question);
  const { state, dispatch } = useContext(SurveyContext);

  const isEditing = state.ui.editingQuestionId === question.id;
  const isMultipleChoice = question.type === QUESTION_TYPES.MULTIPLE_CHOICE;

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  const handleEdit = () => {
    if (isEditing) {
      dispatch({ type: 'SET_EDITING_QUESTION', payload: { questionId: null } });
    } else {
      setWorkingText(question.question); // заполнить форму актуальным текстом
      dispatch({
        type: 'SET_EDITING_QUESTION',
        payload: { questionId: question.id },
      });
    }
  };

  const handleSave = () => {
    if (!workingText.trim()) return;
    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: { id: question.id, newText: workingText.trim() },
    });
    dispatch({ type: 'SET_EDITING_QUESTION', payload: { questionId: null } });
  };

  const handleCancel = () => {
    setWorkingText(question.question);
    dispatch({ type: 'SET_EDITING_QUESTION', payload: { questionId: null } });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      dispatch({ type: 'DELETE_QUESTION', payload: { id: question.id } });
    }
  };

  const handleAddOption = () => {
    const optionText = prompt('Enter new option text:');
    if (optionText && optionText.trim()) {
      dispatch({
        type: 'ADD_OPTION_TO_QUESTION',
        payload: { questionId: question.id, optionText: optionText.trim() },
      });
    }
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          <button className={styles['edit-btn']} onClick={handleEdit}>
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className={styles['question-content']}>
          <input
            type="text"
            value={workingText}
            onChange={(e) => setWorkingText(e.target.value)}
            className={styles['question-input']}
            autoFocus
          />
          <div className={styles['title-actions']}>
            <button
              onClick={handleSave}
              className={styles['save-btn']}
              disabled={!workingText.trim()}
            >
              Save
            </button>
            <button onClick={handleCancel} className={styles['cancel-btn']}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className={styles['question-content']}>
          <h3>{question.question}</h3>
        </div>
      )}

      {isMultipleChoice && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {isEditing
              ? question.options.map((option, index) => (
                  <OptionEditor
                    key={`${question.id}-${index}-${option}`}
                    questionId={question.id}
                    option={option}
                    index={index}
                    canDelete={question.options.length > 2}
                  />
                ))
              : question.options.map((option, index) => (
                  <li key={index} className={styles['option-item']}>
                    <span className={styles['option-text']}>{option}</span>
                  </li>
                ))}
          </ul>
          {isEditing && (
            <button
              onClick={handleAddOption}
              className={styles['add-option-btn']}
            >
              + Add Option
            </button>
          )}
        </div>
      )}
    </div>
  );
}
