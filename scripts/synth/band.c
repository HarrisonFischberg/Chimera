// Compile with Zig 0.14.1 and TinySoundFont v0.9 as described in README.
#define TSF_IMPLEMENTATION
#define TSF_NO_STDIO
#include "tsf.h"
static tsf *bank;
static float out[8192];
#define PUBLIC(name) __attribute__((export_name(#name)))
PUBLIC(alloc) unsigned char *reserve(unsigned size){return malloc(size);}
PUBLIC(load) int load(unsigned char* data, int size, int hz){
 bank=tsf_load_memory(data,size);free(data);
 if(!bank) return 0;
 tsf_set_output(bank, TSF_STEREO_INTERLEAVED, hz, -11.0f);
 return tsf_set_max_voices(bank,128);
}
PUBLIC(setup) void setup(int channel,int preset,int pan){
 tsf_channel_set_presetnumber(bank,channel,preset<0?0:preset,preset<0);
 tsf_channel_midi_control(bank,channel,10,pan);
 tsf_channel_midi_control(bank,channel,7,preset==18?72:96);
 tsf_channel_set_pitchrange(bank,channel,4);
}
PUBLIC(note) void note(int channel,int key,int velocity){
 if(velocity>0) tsf_channel_note_on(bank,channel,key,velocity/127.f);
 else tsf_channel_note_off(bank,channel,key);
}
PUBLIC(bend) void bend(int channel,int value){tsf_channel_set_pitchwheel(bank,channel,value);}
PUBLIC(render) float* render(int count){
 if(count<0||count>4096)return NULL;
 tsf_render_float(bank,out,count,0);return out;
}
