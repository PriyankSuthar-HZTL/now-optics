import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";



export const initializeMediaPipeModel = async () => {
    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );


    const faceLandmarks = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath: "mediapipeModels/face_landmarker.task",
            delegate: "GPU"
        },
        outputFaceBlendshapes: true,
        runningMode: "IMAGE",
        numFaces: 1
    });

    return faceLandmarks
}