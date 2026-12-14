import unittest
import numpy as np
from recordings import compare, SR

class RecordingCheck(unittest.TestCase):
    def setUp(self):
        rng=np.random.default_rng(217)
        self.pitch=rng.integers(52,72,144).tolist()
        self.song=dict(start=0,grid=[0,76],times=[0,76],end=75,bpm=60,band=[[1.5,1]],
            voices=[[1.5,'male','lead','fixture',{'notes':[[p,.5] for p in self.pitch]}]])

    def audio(self,scale=1,delay=0):
        y=np.zeros(SR*75)
        for i,p in enumerate(self.pitch):
            a=int(SR*((1.8+i*.5)*scale+delay))
            x=np.arange(int(.48*SR*scale))/SR
            y[a:a+len(x)]=np.sin(2*np.pi*440*2**((p-69)/12)*x)
        return y

    def test_drift_and_wrong_note(self):
        self.song['voices'][0][4]['notes'][42][0]+=2
        audio=self.audio(1.01,.34)
        result,edited=compare(self.song,audio,True)
        self.assertTrue(result['fit']['apply'])
        self.assertEqual(edited['voices'][0][4]['notes'][42][0],self.pitch[42])
        self.assertEqual(len(result['changes']),1)
        result,mix=compare(self.song,audio)
        self.assertEqual(result['changes'],[])
        self.assertEqual(mix['voices'][0][4]['notes'][42][0],self.pitch[42]+2)

    def test_reject(self):
        for signal in (np.zeros(SR*75), self.audio()[:SR*15], self.audio(),self.audio()[::-1]):
            self.assertIsNone(compare(self.song,signal,True)[1])

if __name__=='__main__':unittest.main()
