// @vitest-environment jsdom
import React from 'react'
import {cleanup,render,screen,fireEvent} from '@testing-library/react'
import {afterEach,expect,test,vi} from 'vitest'
import App from './App'
import {reviewScenario,scenarios} from './reviewer'
afterEach(cleanup)
test.each([...scenarios,'invalid',null,{scenario:'fictional_complete'}])('abstains for %s',scenario=>{
 const result=reviewScenario(scenario)
 expect(result.observedAt).toBeNull()
 expect(result.prediction).toBeNull()
 expect(result.clinicalRecommendations).toEqual([])
 expect(result.liveDeviceConnected).toBe(false)
 expect(result.clinicallyValidated).toBe(false)
 if(scenario!=='fictional_complete') expect(result.values).toBeNull()
})
test('no patient intake, sign-in, or clinical promise',()=>{
 render(<App/>)
 expect(screen.getByRole('note').textContent).toContain('Hypothetical display only')
 expect(screen.queryByRole('textbox')).toBeNull()
 expect(document.querySelector('form,input[type=password],input[type=file],input[type=email]')).toBeNull()
 expect(screen.getByText('Not available')).toBeTruthy()
})
test('data sample and stale withdrawal are interactive',()=>{
 render(<App/>)
 fireEvent.click(screen.getByRole('button',{name:'Data quality'}))
 expect(screen.getByRole('table',{name:'Fictional display values'})).toBeTruthy()
 fireEvent.change(screen.getByLabelText('Evidence scenario'),{target:{value:'fictional_stale'}})
 expect(screen.queryByRole('table')).toBeNull()
 expect(screen.getByText('Display withheld')).toBeTruthy()
 fireEvent.change(screen.getByLabelText('Evidence scenario'),{target:{value:'conflicting'}})
 expect(screen.getByText(/sources disagree/)).toBeTruthy()
})
test('all panels no network calls; risk, devices, privacy explicitly disabled',()=>{
 const f=vi.spyOn(globalThis,'fetch').mockRejectedValue(new Error('network forbidden'))
 try {
 render(<App/>)
 fireEvent.click(screen.getByRole('button',{name:'Prediction status'}))
 expect(screen.getByRole('heading',{name:'No risk score or diagnosis'})).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:'Devices & alerts'}))
 expect(screen.getByText(/No alerts or messages will be sent/)).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:'Privacy'}))
 expect(screen.getByText(/No sign-up, passwords/)).toBeTruthy()
 expect(f).not.toHaveBeenCalled()
 }finally{f.mockRestore()}
})
test('accessible controls work and reset clears display state',()=>{
 render(<App/>)
 fireEvent.click(screen.getByLabelText('Larger text'))
 fireEvent.click(screen.getByLabelText('High contrast'))
 expect(document.querySelector('.shell.large.contrast')).toBeTruthy()
 fireEvent.change(screen.getByLabelText('Evidence scenario'),{target:{value:'missing'}})
 fireEvent.click(screen.getByRole('button',{name:'Reset reviewer'}))
 expect(document.querySelector('.shell.large,.shell.contrast')).toBeNull()
 expect((screen.getByLabelText('Evidence scenario') as HTMLSelectElement).value).toBe('fictional_complete')
})
