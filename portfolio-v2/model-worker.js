import {pipeline, env} from './assets/inference/transformers.min.js';

// Only same-origin model files are available. The question never leaves this worker.
const assets = new URL('./assets/inference/', import.meta.url).href;
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = assets;
env.backends.onnx.wasm.wasmPaths = assets;
env.backends.onnx.wasm.numThreads = 1;
let model;
self.onmessage = async ({data:{id,question,passages}}) => {
  try {
    model ??= pipeline('text2text-generation','flan-t5-small',{quantized:true});
    const generate = await model;
    const context = passages.join(' ').slice(0,1350);
    const [output] = await generate('Answer the question from the context. Context: '+context+' Question: '+question+' Answer:', {
      max_new_tokens:44, num_beams:1, do_sample:false, repetition_penalty:1.1
    });
    self.postMessage({id,text:output.generated_text});
  } catch {
    self.postMessage({id,error:true});
  }
};
