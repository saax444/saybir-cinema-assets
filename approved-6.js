window.mountApproved = function(root) {
  if (!root?.isConnected || root.id !== 'scene') return;
  const words = root.querySelector('.words'), turn = root.querySelector('.turn'), links = root.querySelector('.links');
  if (!words || !turn || !links) return;
  const saved = Array.from(root.childNodes);
  const anchors = [words, turn, links].map(node => {
    const marker = document.createComment('');
    node.replaceWith(marker);
    return () => marker.replaceWith(node);
  });
  const layouts = [
    'tide','nocturne','notebook','play','duet','album','garden','pulse','city','river'
  ];
  const section = (name, ...children) => {
    const el = document.createElement('div');
    el.className = name;
    el.append(...children);
    return el;
  };
  const art = section('art', ...['a','b','c'].map(name=>section(name)));
  art.setAttribute('aria-hidden','true');
  const stage = section('stage', words, art);
  const chapters = section('chapters',turn,links);
  root.dataset.layout = layouts[6];
  root.id = 'reel';
  root.replaceChildren(section('track',stage), chapters);
  return () => {
    anchors.forEach(restore=>restore());
    root.replaceChildren(...saved);
    root.id = 'scene';
    delete root.dataset.layout;
  };
};
