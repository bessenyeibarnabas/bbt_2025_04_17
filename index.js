import { createDiv, createButton } from './gomszab.js';
import { ViewElement, ListViewElement, addView } from './view.js';
import { QuestionManager } from './question.js';
import { NavigationBar } from './navbar.js';
import data from './data.json' with { type: 'json' }

const questionManager = new QuestionManager();
questionManager.loadFromData(data.questions);

const listView = new ListViewElement(questionManager, data.tableHeader);

const navbar = createDiv({ id: 'navbar' });
document.body.appendChild(navbar);
const viewContainer = createDiv();
document.body.appendChild(viewContainer);

const navigationBar = new NavigationBar(viewContainer);
navbar.appendChild(navigationBar.buttonbar);
navigationBar.addView('Lista', listView);
navigationBar.addView('Hozzáadás', addView);

navigationBar.navigateTo(listView);
navigationBar.setActive(navigationBar.buttons[0]);



//
