import { motion, useAnimationControls, useMotionValue } from "framer-motion";
import { useEffect } from "react";


export function Card({ cards, title, description, committing, id, isInitialRender, index, handleCardMove }) {
    const x = useMotionValue(0);
    const controls = useAnimationControls()

    const THRESHOLD_PX = 250;
    const VELOCITY_MIN = 600;

    const variants = {
        initial: {
            y: index * -8 + 10,
            scaleX: 1 - index * 0.08,
            opacity: 0
        },
        animate: {
            y: index * -8,
            scaleX: 1 - index * 0.08,
            opacity: 1,
            transition: { duration: 0.15, delay: isInitialRender.current ? index * 0.05 : 0 }
        },
        exit: {
            y: index * -8 - 10,
            scaleX: 1 - (index + 1) * 0.08,
            opacity: 0,
            transition: { type: "spring", bounce: 0, duration: 0.2 }
        }
    }

    useEffect(() => {
        controls.start("animate")
    }, [cards])


    async function handleDragEnd(
        _e,
        info
    ) {
        if (committing?.current) return;

        const distance = info.offset.x;
        const speed = info.velocity.x;
        const absDist = Math.abs(distance);
        const absVel = Math.abs(speed);

        const shouldCommit = absDist > THRESHOLD_PX || absVel > VELOCITY_MIN;

        if (!shouldCommit) {
            await controls.start({
                x: 0,
                y: index * -8,
                rotate: 0,
                transition: { type: "spring", stiffness: 600, damping: 38 }
            });
            return;
        }

        committing.current = true;


        await controls.start({
            x: 0,
            y: cards.length * -4,
            scaleX: 1 - cards.length * 0.08,
            zIndex: 0,
            translateZ: -100,
            opacity: 1,
            transition: { duration: 0.3, ease: "easeInOut", bounce: 0 }
        });

        handleCardMove()

        committing.current = false;
    }

    return (
        <motion.div
            key={id}
            initial="initial"
            animate={controls}
            exit="exit"
            transition="transition"
            variants={variants}
            layout
            className="card"
            style={{ "--index": index, x }}
            drag
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            dragElastic={0.2}
        >
            <div className="left">
                <h2 className="card-title">{title},</h2>
                <motion.p layout="position" className="card-description">
                    {description}
                </motion.p>
            </div>

            <div className="right">

            </div>
        </motion.div>
    )
}