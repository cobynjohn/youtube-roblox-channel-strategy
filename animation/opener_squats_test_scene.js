// ##################################################################################################
// #  SCENE   Opener test: frantic squats (3 s), reusable "what is going on?" hook                    #
// ##################################################################################################
const ME = { shirt: '#8c1d40', hoodie: true, pants: '#2e3f66', hair: ['short', '#4a2a17'], shoes: '#f2f2f2', face: { brow: '#4a2a17' } };
const N1 = { shirt: '#59b84a', skirt: '#333', hair: ['long', '#e8c36a'], shoes: '#fff', face: { blush: true } };
const N2 = { shirt: '#2f7be0', pants: '#222', hat: ['cap', '#e0262b'], shoes: '#fff' };
const kid = (s, parent) => { const k = makeKid(s); parent.add(k.root); return k; };
const TOWN = group(scene, 0, 0, 0);
makeStreet(TOWN, { length: 120 });
[[-13, 6, '#e8a0a0'], [-13, -12, '#a0c8e8'], [13, 2, '#f2d27a'], [13, -16, '#b4e0a0']].forEach(([x, z, c]) => PROPS.house(TOWN, x, z, x < 0 ? 90 : -90, c, '#7a4a3a'));
[[-20, 16], [20, 12], [-21, -24]].forEach(([x, z]) => PROPS.tree(TOWN, x, z, 1.2, '#3f9e3a'));
const me = kid(ME, TOWN), n1 = kid(N1, TOWN), n2 = kid(N2, TOWN);
function renderAt(t) {
  setLook({ ...DAY_LOOK, at: [0, 0, 4], shadow: [-24, 24, 24, -30] });
  pose(me, { ...OPENERS.franticSquats(t), x: 0, z: 4, yaw: 10 });
  pose(n1, { ...POSES.stand(t), x: -4.5, z: -1, yaw: 40, face: 'sideeye', armR: [40, 40, 62] });
  pose(n2, { ...POSES.stand(t, 1), x: 4.2, z: -2.5, yaw: -35, face: 'awkward' });
  const c = camFrom([[0, 1.2, 3.6, 13.5, 0, 3.6, 4], [3, .6, 3.2, 11, 0, 3.2, 4]], t), sh = openerShake(t);
  camera.position.set(c[0] + sh[0], c[1] + sh[1], c[5] + (c[2] - c[5]) * sh[3]); camera.lookAt(c[3], c[4] + sh[1] * .5, c[5]);
  camera.updateMatrixWorld(); stage.render();
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
