'use strict'

import { criarHearder } from "./components/header.js"
import { criarFooter } from "./components/footer.js"
import { criarHome } from "./pages/home.js"

criarHearder();
document.body.insertAdjacentHTML("beforeend", criarHome());
document.body.insertAdjacentHTML("beforeend", criarFooter());