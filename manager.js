/**
 * @callback RenderCallback
 * @param {Question[]} list
 * @returns {void}
 */

import { Question } from "./question";

class QuestionManager {
    
    /**
     * @type {Question[]}
     */
    #questionList;

    /**
     * @type {RenderCallback}
     */
    #renderCallback;

    /**
     * 
     * @param {import("./gomszab").QuestionType[]} questions 
     */
    constructor(questions) {

    }

    /**
     * @returns {void}
     */
    get getAllElement(){

    }

    /**
     * @param {RenderCallback} value
     */
    set renderCallback(value){
        return this.#renderCallback = value;        
    }

    /**
     * 
     * @param {import("./gomszab").QuestionType} question 
     * @returns {Question}
     */
    createQuestion(question){

    }
}



