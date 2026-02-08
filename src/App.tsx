import styled from 'styled-components';
import { ComponentPanel } from './components/ComponentPanel';
import { Canvas } from './components/Canvas';
import { PropertyEditor } from './components/PropertyEditor';
import { Toolbar } from './components/Toolbar';

const AppContainer = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: linear-gradient(180deg, #3d4d35 0%, #2a3626 100%);
  color: #f4e4c1;
  display: flex;
  align-items: center;
  padding: 0 30px;
  box-shadow:
    0 4px 0 rgba(0, 0, 0, 0.3),
    0 6px 12px rgba(0, 0, 0, 0.4),
    inset 0 2px 0 rgba(255, 255, 255, 0.1),
    inset 0 -2px 0 rgba(0, 0, 0, 0.3);
  border-bottom: 3px solid #1a221a;
  z-index: 999;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: bold;
  text-shadow:
    2px 2px 4px rgba(0, 0, 0, 0.8),
    0 0 10px rgba(244, 228, 193, 0.3);
  letter-spacing: 1px;
`;

const MainContent = styled.div`
  display: flex;
  flex: 1;
  margin-top: 70px;
`;

function App() {
  return (
    <>
      <Header>
        <Title>AI虚拟办公室设计工具</Title>
      </Header>
      <AppContainer>
        <MainContent>
          <ComponentPanel />
          <Canvas />
          <PropertyEditor />
        </MainContent>
        <Toolbar />
      </AppContainer>
    </>
  );
}

export default App;
