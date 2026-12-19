
var Movement = pc.createScript('movement');

// =============================================
// HEAD
// =============================================

Movement.attributes.add('headCamera', {
    type: 'entity',
    title: 'VR Head Camera'
});

Movement.attributes.add('headBone', {
    type: 'entity',
    title: 'Head Bone'
});

Movement.attributes.add('neckBone', {
    type: 'entity',
    title: 'Neck Bone'
});

// =============================================
// LEFT ARM
// =============================================

Movement.attributes.add('leftShoulder', {
    type: 'entity',
    title: 'Left Shoulder'
});

Movement.attributes.add('leftUpperArm', {
    type: 'entity',
    title: 'Left Upper Arm'
});

Movement.attributes.add('leftLowerArm', {
    type: 'entity',
    title: 'Left Lower Arm'
});

Movement.attributes.add('leftHand', {
    type: 'entity',
    title: 'Left Hand'
});

// =============================================
// RIGHT ARM
// =============================================

Movement.attributes.add('rightShoulder', {
    type: 'entity',
    title: 'Right Shoulder'
});

Movement.attributes.add('rightUpperArm', {
    type: 'entity',
    title: 'Right Upper Arm'
});

Movement.attributes.add('rightLowerArm', {
    type: 'entity',
    title: 'Right Lower Arm'
});

Movement.attributes.add('rightHand', {
    type: 'entity',
    title: 'Right Hand'
});

// =============================================
// LEFT FINGERS
// =============================================

Movement.attributes.add('leftIndex1', {
    type: 'entity',
    title: 'Left Index 1'
});

Movement.attributes.add('leftIndex2', {
    type: 'entity',
    title: 'Left Index 2'
});

Movement.attributes.add('leftIndex3', {
    type: 'entity',
    title: 'Left Index 3'
});

Movement.attributes.add('leftPinkie1', {
    type: 'entity',
    title: 'Left Pinkie 1'
});

Movement.attributes.add('leftPinkie2', {
    type: 'entity',
    title: 'Left Pinkie 2'
});

Movement.attributes.add('leftPinkie3', {
    type: 'entity',
    title: 'Left Pinkie 3'
});

Movement.attributes.add('leftThumb1', {
    type: 'entity',
    title: 'Left Thumb 1'
});

Movement.attributes.add('leftThumb2', {
    type: 'entity',
    title: 'Left Thumb 2'
});

Movement.attributes.add('leftThumb3', {
    type: 'entity',
    title: 'Left Thumb 3'
});

// =============================================
// RIGHT FINGERS
// =============================================

Movement.attributes.add('rightIndex1', {
    type: 'entity',
    title: 'Right Index 1'
});

Movement.attributes.add('rightIndex2', {
    type: 'entity',
    title: 'Right Index 2'
});

Movement.attributes.add('rightIndex3', {
    type: 'entity',
    title: 'Right Index 3'
});

Movement.attributes.add('rightPinkie1', {
    type: 'entity',
    title: 'Right Pinkie 1'
});

Movement.attributes.add('rightPinkie2', {
    type: 'entity',
    title: 'Right Pinkie 2'
});

Movement.attributes.add('rightPinkie3', {
    type: 'entity',
    title: 'Right Pinkie 3'
});

Movement.attributes.add('rightThumb1', {
    type: 'entity',
    title: 'Right Thumb 1'
});

Movement.attributes.add('rightThumb2', {
    type: 'entity',
    title: 'Right Thumb 2'
});

Movement.attributes.add('rightThumb3', {
    type: 'entity',
    title: 'Right Thumb 3'
});

// =============================================
// SETTINGS
// =============================================

Movement.attributes.add('fingerCurlAngle', {
    type: 'number',
    default: 70,
    title: 'Finger Curl Angle'
});

Movement.attributes.add('thumbCurlAngle', {
    type: 'number',
    default: 40,
    title: 'Thumb Curl Angle'
});

Movement.attributes.add('elbowDrop', {
    type: 'number',
    default: 0.08,
    title: 'Elbow Bend'
});


// =============================================
// ARM LOCOMOTION SETTINGS (ADDED)
// =============================================

Movement.attributes.add('playerRoot', {
    type: 'entity',
    title: 'Player Root'
});

Movement.attributes.add('leftHandCollider', {
    type: 'entity',
    title: 'Left Hand Collider'
});

Movement.attributes.add('rightHandCollider', {
    type: 'entity',
    title: 'Right Hand Collider'
});

Movement.attributes.add('locomotionEnabled', {
    type: 'boolean',
    default: true,
    title: 'Enable Arm Locomotion'
});

Movement.attributes.add('locomotionMultiplier', {
    type: 'number',
    default: 1,
    min: 0,
    max: 3,
    title: 'Locomotion Multiplier'
});

Movement.attributes.add('maxLocomotionSpeed', {
    type: 'number',
    default: 8,
    min: 1,
    max: 20,
    title: 'Maximum Locomotion Speed'
});


// =============================================
// INITIALIZE
// =============================================

Movement.prototype.initialize = function () {

    this.fingerData = {};

    var self = this;

    var fingerNames = [
        'leftIndex1',
        'leftIndex2',
        'leftIndex3',
        'leftPinkie1',
        'leftPinkie2',
        'leftPinkie3',
        'leftThumb1',
        'leftThumb2',
        'leftThumb3',

        'rightIndex1',
        'rightIndex2',
        'rightIndex3',
        'rightPinkie1',
        'rightPinkie2',
        'rightPinkie3',
        'rightThumb1',
        'rightThumb2',
        'rightThumb3'
    ];

    fingerNames.forEach(function (name) {

        var bone = self[name];

        if (!bone) return;

        self.fingerData[name] = {
            bone: bone,
            originalRotation: bone.getLocalEulerAngles().clone()
        };

    });

    this.elbowPosition = new pc.Vec3();
    this.shoulderPosition = new pc.Vec3();
    this.handPosition = new pc.Vec3();

    console.log('Movement system initialized!');
};

// =============================================
// FINGER ANIMATION
// =============================================

Movement.prototype.animateFinger = function (
    name,
    amount,
    angle,
    multiplier
) {

    var data = this.fingerData[name];

    if (!data) return;

    var rotation = data.originalRotation;

    var curl = amount * angle * multiplier;

    data.bone.setLocalEulerAngles(
        rotation.x + curl,
        rotation.y,
        rotation.z
    );
};

// =============================================
// ANIMATE HAND
// =============================================

Movement.prototype.animateHand = function (
    side,
    trigger,
    grip,
    thumb
) {

    var prefix = side;

    // INDEX FINGER

    this.animateFinger(
        prefix + 'Index1',
        trigger,
        this.fingerCurlAngle,
        0.65
    );

    this.animateFinger(
        prefix + 'Index2',
        trigger,
        this.fingerCurlAngle,
        0.85
    );

    this.animateFinger(
        prefix + 'Index3',
        trigger,
        this.fingerCurlAngle,
        0.65
    );

    // PINKIE

    this.animateFinger(
        prefix + 'Pinkie1',
        grip,
        this.fingerCurlAngle,
        0.65
    );

    this.animateFinger(
        prefix + 'Pinkie2',
        grip,
        this.fingerCurlAngle,
        0.85
    );

    this.animateFinger(
        prefix + 'Pinkie3',
        grip,
        this.fingerCurlAngle,
        0.65
    );

    // THUMB

    this.animateFinger(
        prefix + 'Thumb1',
        thumb,
        this.thumbCurlAngle,
        0.65
    );

    this.animateFinger(
        prefix + 'Thumb2',
        thumb,
        this.thumbCurlAngle,
        0.85
    );

    this.animateFinger(
        prefix + 'Thumb3',
        thumb,
        this.thumbCurlAngle,
        0.65
    );
};

// =============================================
// ARM MOVEMENT
// =============================================

Movement.prototype.moveArm = function (
    shoulder,
    upperArm,
    lowerArm,
    hand,
    position,
    rotation
) {

    if (!upperArm || !lowerArm || !hand) return;

    // Controller position

    this.handPosition.copy(position);

    // Approximate elbow position

    if (shoulder) {

        this.shoulderPosition.copy(
            shoulder.getPosition()
        );

    } else {

        this.shoulderPosition.copy(
            upperArm.getPosition()
        );

    }

    this.elbowPosition.lerp(
        this.shoulderPosition,
        this.handPosition,
        0.5
    );

    // Bend elbow slightly

    this.elbowPosition.y -= this.elbowDrop;

    // Rotate upper arm towards elbow

    upperArm.lookAt(this.elbowPosition);

    // Move lower arm to elbow

    lowerArm.setPosition(this.elbowPosition);

    // Rotate lower arm towards hand

    lowerArm.lookAt(this.handPosition);

    // Move hand to controller

    hand.setPosition(position);
    hand.setRotation(rotation);
};

// =============================================
// UPDATE
// =============================================

Movement.prototype.update = function (dt) {

    if (!this.app.xr || !this.app.xr.active) return;

    // =========================================
    // HEAD TRACKING
    // =========================================

    if (this.headCamera && this.headBone) {

        var headPosition = this.headCamera.getPosition();

        var headRotation = this.headCamera.getRotation();

        this.headBone.setPosition(headPosition);

        this.headBone.setRotation(headRotation);
    }

    // =========================================
    // CONTROLLER TRACKING
    // =========================================

    var sources = this.app.xr.input.inputSources;

    for (var i = 0; i < sources.length; i++) {

        var source = sources[i];

        if (!source.grip) continue;

        var position = source.getPosition();

        var rotation = source.getRotation();

        if (!position || !rotation) continue;

        var gamepad = source.gamepad;

        if (!gamepad) continue;

        var isLeft = source.handedness === 'left';

        var prefix = isLeft ? 'left' : 'right';

        // =====================================
        // CONTROLLER BUTTONS
        // =====================================

        // Trigger: Index finger

        var trigger = gamepad.buttons[0] ?
            gamepad.buttons[0].value : 0;

        // Grip: Pinkie

        var grip = gamepad.buttons[1] ?
            gamepad.buttons[1].value : 0;

        // A/B or X/Y: Thumb

        var buttonA = gamepad.buttons[4] ?
            gamepad.buttons[4].pressed : false;

        var buttonB = gamepad.buttons[5] ?
            gamepad.buttons[5].pressed : false;

        var thumb = (buttonA || buttonB) ? 1 : 0;

        // =====================================
        // ARM REFERENCES
        // =====================================

        var shoulder = isLeft ?
            this.leftShoulder : this.rightShoulder;

        var upperArm = isLeft ?
            this.leftUpperArm : this.rightUpperArm;

        var lowerArm = isLeft ?
            this.leftLowerArm : this.rightLowerArm;

        var hand = isLeft ?
            this.leftHand : this.rightHand;

        // =====================================
        // MOVE ARM
        // =====================================

        this.moveArm(
            shoulder,
            upperArm,
            lowerArm,
            hand,
            position,
            rotation
        );

        // =====================================
        // ANIMATE FINGERS
        // =====================================

        this.animateHand(
            prefix,
            trigger,
            grip,
            thumb
        );
    }
};


// =============================================
// ARM LOCOMOTION SYSTEM (ADDED)
// =============================================

// Preserve original initialize function
var originalMovementInitialize = Movement.prototype.initialize;

Movement.prototype.initialize = function () {

    originalMovementInitialize.call(this);

    this.locoPreviousLeft = null;
    this.locoPreviousRight = null;

    this.locoContactsLeft = {};
    this.locoContactsRight = {};

    var self = this;

    // LEFT HAND COLLISIONS

    if (this.leftHandCollider && this.leftHandCollider.collision) {

        this.leftHandCollider.collision.on('collisionstart', function (result) {

            if (result.other) {
                self.locoContactsLeft[result.other.getGuid()] = true;
            }

        });

        this.leftHandCollider.collision.on('collisionend', function (result) {

            if (result.other) {
                delete self.locoContactsLeft[result.other.getGuid()];
            }

        });

    }

    // RIGHT HAND COLLISIONS

    if (this.rightHandCollider && this.rightHandCollider.collision) {

        this.rightHandCollider.collision.on('collisionstart', function (result) {

            if (result.other) {
                self.locoContactsRight[result.other.getGuid()] = true;
            }

        });

        this.rightHandCollider.collision.on('collisionend', function (result) {

            if (result.other) {
                delete self.locoContactsRight[result.other.getGuid()];
            }

        });

    }

    console.log('Arm Locomotion Ready!');
};


// =============================================
// GET CONTROLLER
// =============================================

Movement.prototype.getLocoController = function (hand) {

    var sources = this.app.xr.input.inputSources;

    for (var i = 0; i < sources.length; i++) {

        if (sources[i].handedness === hand && sources[i].grip) {
            return sources[i];
        }

    }

    return null;
};


// =============================================
// UPDATE LOCOMOTION HAND
// =============================================

Movement.prototype.updateLocoHand = function (
    source,
    collider,
    contacts,
    previous
) {

    if (!source || !collider || !collider.rigidbody) {
        return {
            position: null,
            movement: new pc.Vec3()
        };
    }

    var position = source.getPosition();

    if (!position) {
        return {
            position: null,
            movement: new pc.Vec3()
        };
    }

    position = position.clone();

    // Move the physical hand collider

    collider.rigidbody.teleport(
        position,
        source.getRotation()
    );

    var movement = new pc.Vec3();

    // Push player opposite to hand movement
    if (previous && Object.keys(contacts).length > 0) {

        movement.sub2(previous, position);

    }

    return {
        position: position,
        movement: movement
    };
};


// =============================================
// LOCOMOTION UPDATE
// =============================================

// Preserve original update function
var originalMovementUpdate = Movement.prototype.update;

Movement.prototype.update = function (dt) {

    // Run ALL original tracking and animation
    originalMovementUpdate.call(this, dt);

    if (!this.locomotionEnabled) return;

    if (!this.app.xr || !this.app.xr.active) {

        this.locoPreviousLeft = null;
        this.locoPreviousRight = null;

        return;
    }

    var left = this.getLocoController('left');
    var right = this.getLocoController('right');

    // LEFT HAND

    var leftResult = this.updateLocoHand(
        left,
        this.leftHandCollider,
        this.locoContactsLeft,
        this.locoPreviousLeft
    );

    // RIGHT HAND

    var rightResult = this.updateLocoHand(
        right,
        this.rightHandCollider,
        this.locoContactsRight,
        this.locoPreviousRight
    );

    // COMBINE BOTH HAND MOVEMENTS

    var movement = new pc.Vec3();

    movement.add(leftResult.movement);
    movement.add(rightResult.movement);

    movement.mulScalar(this.locomotionMultiplier);

    // LIMIT MOVEMENT SPEED

    var maxDistance = this.maxLocomotionSpeed * dt;

    if (movement.length() > maxDistance) {

        movement.normalize().mulScalar(maxDistance);

    }

    // MOVE PLAYER ROOT

    var root = this.playerRoot || this.entity;

    if (movement.lengthSq() > 0) {

        var newPosition = root.getPosition().clone();

        newPosition.add(movement);

        root.setPosition(newPosition);

    }

    // SAVE PREVIOUS HAND POSITIONS

    this.locoPreviousLeft = leftResult.position;
    this.locoPreviousRight = rightResult.position;

};