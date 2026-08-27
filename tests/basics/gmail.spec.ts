import {test} from '@playwright/test'
test.beforeEach(()=>{
 console.log("openBrowser, Enter url, Login")
})
//test.only('composemail', () => {
//test.skip('composemail', () => {
test('composemail @smoke', () => {
   console.log("composemail")
});
test.afterAll(()=>{
 console.log("--------------ShutdownServer---------------------")
})
test('Savemail', () => {
  console.log("Savemail")
});

test.afterEach(()=>{
 console.log("Logout,close Browser")
})

test('Deletemail', () => {
 console.log("Deletemail")
});

test.beforeAll(()=>{
console.log("-----------------Start server-----------------")

})