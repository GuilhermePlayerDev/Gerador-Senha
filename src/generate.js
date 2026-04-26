/*import { nanoid, customAlphabet } from 'nanoid';
const id = nanoid();
const criarSenha = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%', 12);
const senha = criarSenha(); // fK9mQ2pBaB3!*/

import crypto from "crypto";

let lettersU = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lettersL = "abcdefghijklmnopqrstuvwxyz";
let nums = "0123456789";
let symbs = "!@#$%^&*()_+";

let totals = lettersL + lettersU + nums + symbs;

export function generatePassword(_length, _numbers, _symbols) {
    let _password = '';

    _password += lettersL[crypto.randomInt(lettersL.length)];
    _password += lettersU[crypto.randomInt(lettersU.length)];
    _password += nums[crypto.randomInt(_numbers)];
    _password += symbs[crypto.randomInt(_symbols)];

    for (let i = _password.length; i < _length; i++) {
        _password += totals[crypto.randomInt(totals.length)];
    }

    _password = shufflePassword(_password.split('')).join('');

    return _password;
}

function shufflePassword(password) {
    for (let i = password.length - 1; i > 0; i--) {
        const j = crypto.randomInt(i + 1);
        [password[i], password[j]] = [password[j], password[i]];
    }
    return password;
}