import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function FragranceScene() {
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = sceneRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const mesh = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1, 0.3, 160, 24),
      new THREE.MeshStandardMaterial({
        color: '#b56448',
        metalness: 0.12,
        roughness: 0.3,
      }),
    )
    scene.add(mesh)
    scene.add(new THREE.AmbientLight(0xffffff, 1.8))

    const keyLight = new THREE.DirectionalLight(0xffdfbd, 3)
    keyLight.position.set(3, 4, 5)
    scene.add(keyLight)

    const resize = () => {
      const width = mount.clientWidth || 1
      const height = mount.clientHeight || 1
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    resize()
    window.addEventListener('resize', resize)

    let frameId = 0
    const animate = () => {
      mesh.rotation.x += 0.003
      mesh.rotation.y += 0.006
      renderer.render(scene, camera)
      frameId = window.requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      mesh.geometry.dispose()
      mesh.material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div
      className="scene"
      ref={sceneRef}
      aria-label="Rotating 3D fragrance-inspired form"
    />
  )
}

export default FragranceScene
