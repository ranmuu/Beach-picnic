import * as THREE from "./threejs/three.module.js"
import { OrbitControls } from './threejs/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from './threejs/examples/jsm/loaders/GLTFLoader.js'
import { FontLoader } from './threejs/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from './threejs/examples/jsm/geometries/TextGeometry.js'

const mainCamera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
mainCamera.position.set(0, 1, -9)
mainCamera.lookAt(0, 0, 13)

const secCamera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
secCamera.position.set(0, 1, 10)
secCamera.lookAt(0, 0, -13)
const loader = new GLTFLoader()
const scene = new THREE.Scene()
const renderer = new THREE.WebGLRenderer({
    antialias: true
})

renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap
renderer.setPixelRatio(window.devicePixelRatio)
renderer.setSize(window.innerWidth, window.innerHeight)
const controls = new OrbitControls(mainCamera, renderer.domElement)
controls.target.set(0, 0, 13)
controls.update()

document.body.appendChild(renderer.domElement)
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight)

    mainCamera.aspect = window.innerWidth / window.innerHeight
    mainCamera.updateProjectionMatrix()

    secCamera.aspect = window.innerWidth / window.innerHeight
    secCamera.updateProjectionMatrix()
})


let activeCamera = mainCamera

window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && !event.repeat) {
        event.preventDefault()

        if (activeCamera === mainCamera) {
            activeCamera = secCamera
        } else {
            activeCamera = mainCamera
        }
    }
})


//Light
const sunlight = new THREE.PointLight(
    0xfff698,
    2,        
    400,     
    1         
)

sunlight.position.set(0, 0, -13)
sunlight.castShadow = true
sunlight.shadow.mapSize.width = 1024
sunlight.shadow.mapSize.height = 1024

const ambientLight = new THREE.AmbientLight(
    0xfff3e7,
    0.7
)


scene.add(ambientLight)

//Geometry
const seaGeometry = new THREE.PlaneGeometry(35, 35)
const blanketGeometry = new THREE.PlaneGeometry(5, 5)
const textureLoader = new THREE.TextureLoader()
const fontLoader = new FontLoader()
const caseGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 20)
const btnGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.25, 20)
const signGeometry = new THREE.BoxGeometry(3.4, 2, 0.2)
const stickGeometry = new THREE.CylinderGeometry(0.1, 0.1, 3, 20)
const skyboxLoader = new THREE.CubeTextureLoader()
const sunGeometry = new THREE.SphereGeometry(1)

//texture
const blanketTexture = textureLoader.load('assets/textures/picnic_blanket.jpg')
const seaTexture = textureLoader.load('assets/textures/water.jpg')
const signTexture = textureLoader.load('assets/textures/wood.jpg')
const sunTexture = textureLoader.load('assets/textures/sun.jpg')

blanketTexture.wrapS = THREE.RepeatWrapping
blanketTexture.wrapT = THREE.RepeatWrapping
blanketTexture.repeat.set(3, 5)
seaTexture.wrapS = THREE.RepeatWrapping
seaTexture.wrapT = THREE.RepeatWrapping
seaTexture.repeat.set(2, 2)
signTexture.wrapS = THREE.RepeatWrapping
signTexture.wrapT = THREE.RepeatWrapping
signTexture.repeat.set(1, 1)


//Material
const seaMaterial = new THREE.MeshLambertMaterial({
    color: 0x10518d,
    normalMap: seaTexture
})
const blanketMaterial = new THREE.MeshLambertMaterial({
    color: 0xf1b8ae,
    normalMap: blanketTexture
})
const caseMaterial = new THREE.MeshLambertMaterial({
    color: 0x353535
})
const btnMaterial = new THREE.MeshLambertMaterial({
    color: 0xbb1e1e
})
const signMaterial = new THREE.MeshLambertMaterial({
    color: 0xa77a40,
    normalMap: signTexture
})
const textMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
})
const sunMaterial = new THREE.MeshStandardMaterial({
    map: sunTexture,
    emissive: 0xf5a180,
    emissiveIntensity: 1,
    emissiveMap: sunTexture
})

//Mesh
const sea = new THREE.Mesh(seaGeometry, seaMaterial)
const blanket = new THREE.Mesh(blanketGeometry, blanketMaterial)
const caseBtn = new THREE.Mesh(caseGeometry, caseMaterial)
const btn = new THREE.Mesh(btnGeometry, btnMaterial)
const sign = new THREE.Mesh(signGeometry, signMaterial)
const stick = new THREE.Mesh(stickGeometry, signMaterial)
const sun = new THREE.Mesh(sunGeometry, sunMaterial)


sea.rotation.x = -Math.PI / 2
sea.position.set(0, -1.6, 0)
sea.receiveShadow = true
blanket.position.set(0, -1.1, 3)
blanket.rotation.x = -Math.PI / 2
blanket.castShadow = true
blanket.receiveShadow = true
caseBtn.position.set(2, -1, 1)
caseBtn.castShadow = true
caseBtn.receiveShadow = true
btn.position.set(2, -1, 1)
btn.castShadow = true
btn.receiveShadow = true
sign.position.set(3, 1,-2)
sign.rotation.y = THREE.MathUtils.degToRad(-25)
sign.castShadow = true
sign.receiveShadow = true
stick.position.set(3, 0, -2)
stick.castShadow = true
stick.receiveShadow = true
sun.position.set(0, 0, -13)

//pivot
const dolphinPivot = new THREE.Object3D()
const sunPivot = new THREE.Object3D()

dolphinPivot.position.set(0, -2, -10)

sunPivot.position.set(0, 0, 0)
sunPivot.add(sun)
sunPivot.add(sunlight)

scene.add(sea)
scene.add(blanket)
scene.add(caseBtn)
scene.add(btn)
scene.add(sign)
scene.add(stick)
scene.add(dolphinPivot)
scene.add(sunPivot)

//LOADER
loader.load('assets/objects/island.glb', function (gltf) {

    const island = gltf.scene

    island.scale.set(8, 8, 8)
    island.position.set(0, -2, 0)
    island.rotation.x = THREE.MathUtils.degToRad(-3.8)

    scene.add(island)

})



let kwaso
loader.load('assets/objects/bread_one.glb', function (gltf) {

    kwaso = gltf.scene

    kwaso.scale.set(8, 8, 8)
    kwaso.position.set(8.5, -3, 5)

    scene.add(kwaso)

})


let sourBread
loader.load('assets/objects/bread_two.glb', function (gltf) {

    sourBread = gltf.scene

    sourBread.scale.set(3, 3, 3)
    sourBread.position.set(0, -2, 3)

    sourBread.visible = false

    scene.add(sourBread)

})

fontLoader.load('assets/font/font.json', function(font) {

    // Create text geometry
    const textGeometry = new TextGeometry("ram's picnic", {
        font: font,
        size: 0.3 ,
        height: 0.1
    })

    // Create text material
    const textMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    })

    // Create text mesh
    const text = new THREE.Mesh(textGeometry, textMaterial)

    text.position.set(1.8, 1, -2.5)
    text.rotation.y = THREE.MathUtils.degToRad(-25)

    text.castShadow = true
    text.receiveShadow = true

    scene.add(text)
})

const skyboxTexture = skyboxLoader.load([
    'assets/sky/px.png',
    'assets/sky/nx.png',
    'assets/sky/py.png',
    'assets/sky/ny.png',
    'assets/sky/pz.png',
    'assets/sky/nz.png'
])

scene.background = skyboxTexture

loader.load('assets/objects/dolphin.glb', function(gltf) {

    const dolphin = gltf.scene

    dolphin.scale.set(20, 20, 20)
    dolphin.position.set(0, 3, 0)


    dolphinPivot.add(dolphin)
})


const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2()

let showKwaso = true

renderer.domElement.addEventListener('click', function(event) {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

    raycaster.setFromCamera(mouse, activeCamera)

    const intersects = raycaster.intersectObject(btn)

    if (intersects.length > 0) {

        if (showKwaso === true) {
            kwaso.visible = false
            sourBread.visible = true
            showKwaso = false
        } else {
            kwaso.visible = true
            sourBread.visible = false
            showKwaso = true
        }

    }

})


function animate(){
    requestAnimationFrame(animate)


    dolphinPivot.rotation.x -= 0.015

    sun.rotation.x += 0.01
    sunPivot.rotation.x += 0.0008

    renderer.render(scene, activeCamera)
}

animate()